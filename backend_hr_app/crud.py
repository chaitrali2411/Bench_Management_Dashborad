from sqlalchemy.orm import Session
from backend_hr_app.models import JobOpening, EmployeeProfile, UserAccount
from datetime import datetime
from sqlalchemy.orm import joinedload


# 🔐 Authentication function
def authenticate_user(db: Session, username: str, password: str):
    user = db.query(UserAccount).filter(UserAccount.name == username).first()
    if not user or user.password != password:
        return None
    return user


# 📌 Create a new job
def create_job(db: Session, job_data: dict):
    new_job = JobOpening(**job_data)
    db.add(new_job)
    db.commit()
    db.refresh(new_job)
    return new_job


# 📄 Get all jobs
def get_all_jobs(db: Session):
    return db.query(JobOpening).all()


# 🔍 Get a job by ID
def get_job_by_id(db: Session, job_id: int):
    return db.query(JobOpening).filter(JobOpening.job_id == job_id).first()


# 📄 Get all employee resumes
def get_all_resumes(db: Session):
    return db.query(EmployeeProfile).all()


def get_bench_employees(db: Session):
    return db.query(EmployeeProfile).options(joinedload(EmployeeProfile.user)).filter(EmployeeProfile.status == "bench").all()
