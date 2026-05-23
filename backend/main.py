from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from datetime import timedelta
import uuid

import models, schemas, database, auth

models.Base.metadata.create_all(bind=database.engine)

app = FastAPI(title="HunterEdu API")

# Allow requests from the frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict to "http://cyberedu-uz.surge.sh"
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "HunterEdu API is running. Matrix is everywhere."}

@app.post("/api/register", response_model=schemas.UserResponse)
def register(user: schemas.UserCreate, db: Session = Depends(database.get_db)):
    db_user = db.query(models.User).filter(models.User.username == user.username).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Bunday foydalanuvchi nomi band")
    
    db_email = db.query(models.User).filter(models.User.email == user.email).first()
    if db_email:
        raise HTTPException(status_code=400, detail="Bunday email allaqachon ro'yxatdan o'tgan")

    hashed_pw = auth.get_password_hash(user.password)
    new_user = models.User(
        username=user.username, 
        email=user.email, 
        hashed_password=hashed_pw
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user

@app.post("/api/token", response_model=schemas.Token)
def login_for_access_token(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(database.get_db)):
    user = db.query(models.User).filter(
        (models.User.username == form_data.username) | (models.User.email == form_data.username)
    ).first()
    
    if not user or not auth.verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Noto'g'ri login yoki parol",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    access_token_expires = timedelta(minutes=auth.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = auth.create_access_token(
        data={"sub": user.username}, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}

@app.get("/api/users/me", response_model=schemas.UserResponse)
def read_users_me(current_user: models.User = Depends(auth.get_current_user)):
    return current_user

@app.post("/api/progress")
def update_progress(progress: schemas.ProgressUpdate, db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    # Check if progress exists
    existing = db.query(models.Progress).filter(
        models.Progress.user_id == current_user.id,
        models.Progress.course_id == progress.course_id,
        models.Progress.lesson_id == progress.lesson_id
    ).first()

    if existing:
        existing.completed = progress.completed
    else:
        new_prog = models.Progress(
            user_id=current_user.id,
            course_id=progress.course_id,
            lesson_id=progress.lesson_id,
            completed=progress.completed
        )
        db.add(new_prog)
    
    # Simple XP logic: 50 XP per completed lesson
    if progress.completed and not existing:
        current_user.xp += 50
        current_user.level = (current_user.xp // 500) + 1
    
    db.commit()
    return {"message": "Progress updated", "xp": current_user.xp, "level": current_user.level}

@app.get("/api/leaderboard")
def get_leaderboard(db: Session = Depends(database.get_db)):
    top_users = db.query(models.User).order_by(models.User.xp.desc()).limit(10).all()
    return [{"username": u.username, "xp": u.xp, "level": u.level} for u in top_users]

@app.post("/api/create-order")
def create_order(req: schemas.OrderRequest, db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    order_id = str(uuid.uuid4())
    new_order = models.Order(
        id=order_id,
        user_id=current_user.id,
        course_name=req.course_name,
        amount=req.amount,
        status="pending"
    )
    db.add(new_order)
    db.commit()
    
    return {"message": "Buyurtma yaratildi", "order_id": order_id}

@app.post("/api/payment-webhook")
def payment_webhook(callback: schemas.PaymentCallback, db: Session = Depends(database.get_db)):
    order = db.query(models.Order).filter(models.Order.id == callback.order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Buyurtma topilmadi")
    
    if callback.status == "success":
        order.status = "paid"
        user = db.query(models.User).filter(models.User.id == order.user_id).first()
        if user:
            user.is_premium = True
        db.commit()
        return {"status": "ok", "message": "Premium faollashtirildi!"}
    else:
        order.status = "cancelled"
        db.commit()
        return {"status": "error", "message": "To'lov bekor qilindi."}

@app.get("/api/comments/{post_id}", response_model=list[schemas.CommentResponse])
def get_comments(post_id: str, db: Session = Depends(database.get_db)):
    comments = db.query(models.Comment).filter(models.Comment.post_id == post_id).order_by(models.Comment.created_at.desc()).all()
    results = []
    for c in comments:
        author = db.query(models.User).filter(models.User.id == c.user_id).first()
        results.append({
            "id": c.id,
            "post_id": c.post_id,
            "content": c.content,
            "created_at": c.created_at.isoformat(),
            "author_username": author.username if author else "Unknown",
            "author_pic": author.profile_pic if author else ""
        })
    return results

@app.post("/api/comments", response_model=schemas.CommentResponse)
def create_comment(comment: schemas.CommentCreate, db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    new_comment = models.Comment(
        post_id=comment.post_id,
        user_id=current_user.id,
        content=comment.content
    )
    db.add(new_comment)
    db.commit()
    db.refresh(new_comment)
    
    return {
        "id": new_comment.id,
        "post_id": new_comment.post_id,
        "content": new_comment.content,
        "created_at": new_comment.created_at.isoformat(),
        "author_username": current_user.username,
        "author_pic": current_user.profile_pic
    }
