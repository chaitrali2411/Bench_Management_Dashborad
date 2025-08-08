from database import Base, engine
from backend_hr_app import models  # This imports the models to register the tables

# ⚠️ WARNING: This will drop and recreate all tables — only use for fresh setup!
Base.metadata.drop_all(bind=engine)
Base.metadata.create_all(bind=engine)

print("✅ Tables dropped and recreated successfully.")