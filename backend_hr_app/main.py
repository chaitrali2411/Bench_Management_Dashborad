from . import models, crud, database, employee_profile_api, match_resume_api
from .schemas import UserLogin
from fastapi import FastAPI, Depends, HTTPException, Form
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from datetime import datetime

app = FastAPI()

# ✅ Fixes CORS issue — allow frontend to connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ Include routers
app.include_router(employee_profile_api.router)
app.include_router(match_resume_api.router)

# ✅ DB dependency
def get_db():
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()

# ✅ Login endpoint
@app.post("/auth/login")
def login(user: UserLogin, db: Session = Depends(get_db)):
    db_user = crud.authenticate_user(db, user.username, user.password)
    if not db_user:
        raise HTTPException(status_code=401, detail="Invalid username or password")
    return {
        "message": "Login successful",
        "user": {
            "user_id": db_user.user_id,
            "name": db_user.name,
            "email": db_user.email,
            "employee_id": db_user.employee_id,
            "role": db_user.role
        }
    }

# ✅ Get all jobs
@app.get("/jobs")
def get_all_jobs(db: Session = Depends(get_db)):
    jobs = crud.get_all_jobs(db)
    return jobs

# ✅ Upload a job
@app.post("/jobs")
def upload_job(
    title: str = Form(...),
    description: str = Form(...),
    skills_required: str = Form(...),
    db: Session = Depends(get_db)
):
    job_data = {
        "title": title,
        "description": description,
        "skills_required": skills_required,
        "posted_at": datetime.utcnow()
    }
    return crud.create_job(db, job_data)

# ✅ Get job by ID
@app.get("/jobs/{job_id}")
def get_job_by_id(job_id: int, db: Session = Depends(get_db)):
    job = crud.get_job_by_id(db, job_id)
    if job is None:
        raise HTTPException(status_code=404, detail="Job not found")
    return job

# ✅ Get bench employees
@app.get("/employees/bench")
def get_bench_employees(db: Session = Depends(get_db)):
    employees = crud.get_bench_employees(db)
    return employees
