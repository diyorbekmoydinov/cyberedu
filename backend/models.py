from sqlalchemy import Column, Integer, String, Boolean, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from database import Base
import datetime

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    xp = Column(Integer, default=0)
    level = Column(Integer, default=1)
    is_premium = Column(Boolean, default=False)
    profile_pic = Column(String, default="")
    
    comments = relationship("Comment", back_populates="author")

class Progress(Base):
    __tablename__ = "progress"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, index=True)
    course_id = Column(String, index=True)
    lesson_id = Column(String, index=True)
    completed = Column(Boolean, default=False)

class Order(Base):
    __tablename__ = "orders"

    id = Column(String, primary_key=True, index=True) # UUID
    user_id = Column(Integer, index=True)
    course_name = Column(String)
    amount = Column(Integer)
    status = Column(String, default="pending") # pending, paid, cancelled

class Comment(Base):
    __tablename__ = "comments"

    id = Column(Integer, primary_key=True, index=True)
    post_id = Column(String, index=True) # e.g. "blog-1", "lesson-5"
    user_id = Column(Integer, ForeignKey("users.id"))
    content = Column(String)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    author = relationship("User", back_populates="comments")
