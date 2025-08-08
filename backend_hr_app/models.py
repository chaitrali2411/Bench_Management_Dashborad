from sqlalchemy import Column, Integer, String, ForeignKey, Text, TIMESTAMP
from sqlalchemy.orm import relationship
from backend_hr_app.database import Base
from datetime import datetime

class UserAccount(Base):
    __tablename__ = "user_accounts"

    user_id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    email = Column(String)
    employee_id = Column(String)
    role = Column(String)
    created_at = Column(TIMESTAMP, default=datetime.utcnow)  # Add default value for created_at
    password = Column(String)

    # One-to-one relationship with EmployeeProfile
    profile = relationship("EmployeeProfile", back_populates="user", uselist=False)


class EmployeeProfile(Base):
    __tablename__ = "employee_profiles"

    id = Column(Integer, primary_key=True, index=True)  # ✅ Matches existing [PK]
    user_id = Column(Integer, ForeignKey("user_accounts.user_id"))
    resume = Column(Text)
    skills = Column(Text)
    status = Column(String, default="bench")
    created_at = Column(TIMESTAMP, default=datetime.utcnow)  # Only one created_at column with default
    status = Column(String, default="bench")

    # Relationship back to UserAccount
    user = relationship("UserAccount", back_populates="profile")


class JobOpening(Base):
    __tablename__ = "jobs"

    job_id = Column(Integer, primary_key=True, index=True)
    job_title = Column(String)
    job_description = Column(Text)
    status = Column(String)
    location = Column(String)
