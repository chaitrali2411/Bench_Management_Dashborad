from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

# 👇 Login schema
class UserLogin(BaseModel):
    username: str
    password: str

# ✅ You can have other schemas too — for job, user, resume, etc.
class JobCreate(BaseModel):
    title: str
    description: str
    skills_required: str
    posted_at: Optional[datetime] = None

class UserAccountOut(BaseModel):
    name: str
    email: str
    employee_id: str

    class Config:
        orm_mode = True

class EmployeeProfileOut(BaseModel):
    id: int
    user_id: int
    resume: str
    skills: str
    status: str
    created_at: datetime
    user: UserAccountOut   # ✅ include this

    class Config:
        orm_mode = True