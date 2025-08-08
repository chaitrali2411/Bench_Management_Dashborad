from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from backend_hr_app.database import get_db
from backend_hr_app.models import UserAccount, JobOpening, EmployeeProfile

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)

@router.post("/login")
def login(name: str, password: str, db: Session = Depends(get_db)):
    user = db.query(UserAccount).filter(UserAccount.name == name).first()
    if not user or user.password != password:
        raise HTTPException(status_code=401, detail="Invalid name or password")
    return {
        "message": "Login successful",
        "user_id": user.user_id,
        "name": user.name,
        "role": user.role
    }

@router.get("/job/{job_id}")
def get_job_by_id(job_id: int, db: Session = Depends(get_db)):
    job = db.query(JobOpening).filter(JobOpening.job_id == job_id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    return job

@router.get("/match-resumes/{job_id}")
def match_resumes(job_id: int, db: Session = Depends(get_db)):
    job = db.query(JobOpening).filter(JobOpening.job_id == job_id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")

    job_keywords = set(job.job_description.lower().split())

    matching_employees = []
    employees = db.query(EmployeeProfile).all()
    for emp in employees:
        if emp.resume:
            resume_words = set(emp.resume.lower().split())
            match_score = len(job_keywords & resume_words)
            if match_score > 5:  # threshold
                matching_employees.append({
                    "employee_id": emp.user_id,
                    "resume_excerpt": emp.resume[:200] + "...",
                    "match_score": match_score
                })

    return {"job_id": job_id, "matches": matching_employees}
