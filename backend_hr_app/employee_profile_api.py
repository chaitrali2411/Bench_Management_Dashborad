from fastapi import APIRouter, UploadFile, File, Form, HTTPException, Depends
from sqlalchemy.orm import Session
from backend_hr_app.database import get_db
from backend_hr_app.models import EmployeeProfile, UserAccount
from datetime import datetime
import shutil
import os

from backend_hr_app.utils.parser import extract_text, extract_skills_from_text

router = APIRouter()

UPLOAD_DIR = "uploaded_resumes"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/upload-profile/")
async def upload_profile(
    user_id: int = Form(...),
    skills: str = Form(...),
    resume: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    resume_filename = f"{user_id}_{resume.filename}"
    file_path = os.path.join(UPLOAD_DIR, resume_filename)
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(resume.file, buffer)

    try:
        resume_text = extract_text(file_path)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

    extracted_skills = extract_skills_from_text(resume_text)
    manual_skills = [s.strip() for s in skills.split(",") if s.strip()]
    combined_skills = list(set(manual_skills + extracted_skills))
    combined_skills_str = ", ".join(combined_skills)

    user = db.query(UserAccount).filter(UserAccount.user_id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    profile = db.query(EmployeeProfile).filter(EmployeeProfile.user_id == user_id).first()
    if profile:
        profile.resume = file_path
        profile.skills = combined_skills_str
        profile.created_at = datetime.utcnow()
    else:
        profile = EmployeeProfile(
            user_id=user_id,
            resume=file_path,
            skills=combined_skills_str,
            created_at=datetime.utcnow()
        )
        db.add(profile)

    db.commit()
    return {
        "message": "Profile uploaded successfully",
        "extracted_skills": extracted_skills,
        "final_skills_saved": combined_skills
    }
