# backend_hr_app/database.py

from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

DATABASE_URL = "postgresql://postgres:KPIT123@localhost/Bench_DB"

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(bind=engine, autocommit=False, autoflush=False)
Base = declarative_base()

# ✅ THIS is the missing function
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
