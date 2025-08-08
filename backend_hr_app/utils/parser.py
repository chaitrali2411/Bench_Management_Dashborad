import os
import fitz  # PyMuPDF for PDF
import re
from docx import Document  # For DOCX
from backend_hr_app.skill_keywords import SKILL_KEYWORDS

# Extract text from PDF file
def extract_text_from_pdf(file_path):
    doc = fitz.open(file_path)
    return " ".join([page.get_text() for page in doc])

# Extract text from DOCX file
def extract_text_from_docx(file_path):
    doc = Document(file_path)
    return "\n".join([para.text for para in doc.paragraphs])

# Extract text from TXT file
def extract_text_from_txt(file_path):
    with open(file_path, "r", encoding="utf-8") as f:
        return f.read()

# ✅ Unified function to extract text based on file extension
def extract_text(file_path):
    ext = os.path.splitext(file_path)[1].lower()
    if ext == ".pdf":
        return extract_text_from_pdf(file_path)
    elif ext == ".docx":
        return extract_text_from_docx(file_path)
    elif ext == ".txt":
        return extract_text_from_txt(file_path)
    else:
        raise ValueError(f"Unsupported file format: {ext}. Supported formats: PDF, DOCX, TXT")

# ✅ Skill extraction logic from resume text
def extract_skills_from_text(text):
    found_skills = set()
    text = text.lower()

    for category, skills in SKILL_KEYWORDS.items():
        for skill in skills:
            if re.search(r'\b' + re.escape(skill.lower()) + r'\b', text):
                found_skills.add(skill)
    return list(found_skills)

# ✅ Extract individual words from job description for matching
def extract_keywords(text: str) -> list:
    if not text:
        return []
    return [word.strip().lower() for word in text.split() if word.isalpha()]
