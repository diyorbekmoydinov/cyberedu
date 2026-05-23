from pydantic import BaseModel
from typing import Optional

class UserCreate(BaseModel):
    username: str
    email: str
    password: str

class UserResponse(BaseModel):
    id: int
    username: str
    email: str
    xp: int
    level: int
    is_premium: bool

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class ProgressUpdate(BaseModel):
    course_id: str
    lesson_id: str
    completed: bool

class OrderRequest(BaseModel):
    course_name: str
    amount: int

class PaymentCallback(BaseModel):
    order_id: str
    status: str

class CommentCreate(BaseModel):
    post_id: str
    content: str

class CommentResponse(BaseModel):
    id: int
    post_id: str
    content: str
    created_at: str
    author_username: str
    author_pic: str

    class Config:
        from_attributes = True
