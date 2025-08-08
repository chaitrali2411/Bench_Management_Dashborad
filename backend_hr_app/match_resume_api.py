from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from backend_hr_app.database import get_db
from backend_hr_app.models import JobOpening, EmployeeProfile, UserAccount
from backend_hr_app.utils.parser import extract_keywords
import os

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

router = APIRouter()

# Skill synonym normalization map
skill_synonym_map = {
    "python": "python", "java": "java", "javascript": "javascript", "c++": "c++", "c": "c", "c#": "c#",
    "typescript": "typescript", "go": "go", "ruby": "ruby", "php": "php", "html": "html", "css": "css",
    "react": "react", "reactjs": "react", "angular": "angular", "vuejs": "vue", "nextjs": "nextjs",
    "tailwindcss": "tailwind css", "bootstrap": "bootstrap", "nodejs": "node.js", "expressjs": "express",
    "mongodb": "mongodb", "postgresql": "postgresql", "mysql": "mysql", "sqlite": "sqlite", "graphql": "graphql",
    "restapi": "rest api", "json": "json", "ajax": "ajax", "jwt": "jwt", "redux": "redux", "django": "django",
    "flask": "flask", "springboot": "spring boot", "aspnet": "asp.net", "aws": "amazon web services",
    "ec2": "amazon ec2", "s3": "amazon s3", "lambda": "lambda", "cloudwatch": "cloudwatch",
    "cloudformation": "cloudformation", "azure": "azure", "gcp": "gcp", "firebase": "firebase",
    "kubernetes": "kubernetes", "docker": "docker", "jenkins": "jenkins", "terraform": "terraform",
    "ansible": "ansible", "cicd": "ci/cd", "git": "git", "github": "github", "iam": "iam", "vpc": "vpc",
    "loadbalancer": "load balancer", "autosar": "autosar", "can": "can", "lin": "lin", "flexray": "flexray"
}

def normalize_skill(skill):
    key = skill.lower().strip().replace(".", "").replace("-", " ").replace(" ", "")
    return skill_synonym_map.get(key, skill.lower().strip())

@router.get("/match-resumes/{job_id}")
def match_resumes(job_id: int, db: Session = Depends(get_db)):
    # 1. Get job info
    job = db.query(JobOpening).filter(JobOpening.job_id == job_id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")

    # 2. Extract normalized keywords
    job_keywords = set(normalize_skill(k) for k in extract_keywords(job.job_description))
    job_title = job.job_description.lower().split()[0]

    profiles = db.query(EmployeeProfile).all()
    if not profiles:
        raise HTTPException(status_code=404, detail="No employee profiles found")

    matches = []
    skill_corpus = [job.job_description]
    profile_skill_map = []

    for profile in profiles:
        user = db.query(UserAccount).filter(UserAccount.user_id == profile.user_id).first()
        if not user or user.role != "employee" or not profile.skills:
            continue

        normalized_skills = [normalize_skill(s) for s in profile.skills.split(",") if s.strip()]
        profile_skill_str = " ".join(normalized_skills)
        profile_skill_map.append((profile, user, normalized_skills))
        skill_corpus.append(profile_skill_str)

    # 3. Semantic match using TF-IDF
    tfidf = TfidfVectorizer()
    tfidf_matrix = tfidf.fit_transform(skill_corpus)
    job_vec = tfidf_matrix[0:1]
    profile_vecs = tfidf_matrix[1:]
    semantic_scores = cosine_similarity(job_vec, profile_vecs)[0]

    for idx, (profile, user, normalized_skills) in enumerate(profile_skill_map):
        profile_skill_set = set(normalized_skills)
        matched_keywords = job_keywords.intersection(profile_skill_set)

        # Match % by keyword overlap
        match_percentage = (
            round((len(matched_keywords) / len(job_keywords)) * 100, 2)
            if len(job_keywords) > 0 else 0.0
        )

        # Title and location bonus
        title_match_bonus = 5 if job_title in profile.skills.lower() else 0
        domain_match_bonus = 5 if job.location.lower() in profile.skills.lower() else 0

        # TF-IDF semantic score
        semantic_score = round(semantic_scores[idx] * 100, 2)

        # Final score = sum of all
        final_score = min(100.0, match_percentage + semantic_score + title_match_bonus + domain_match_bonus)

        matches.append({
            "user_id": profile.user_id,
            "employee_name": user.name,
            "resume_file": os.path.basename(profile.resume) if profile.resume else "N/A",
            "skills": ", ".join(sorted(profile_skill_set)),
            "matched_keywords": ", ".join(sorted(matched_keywords)),
            "match_percentage": match_percentage,
            "semantic_score": semantic_score,
            "final_score": final_score
        })

    # Sort by best match
    matches.sort(key=lambda x: x["final_score"], reverse=True)

    return {
        "job_id": job.job_id,
        "job_keywords": ", ".join(sorted(job_keywords)),
        "matched_profiles": matches
    }
