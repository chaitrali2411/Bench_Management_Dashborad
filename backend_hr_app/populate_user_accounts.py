from sqlalchemy.orm import Session
from backend_hr_app.database import engine
from backend_hr_app.models import UserAccount
from datetime import datetime

# Create a new database session
session = Session(bind=engine)

# List of user data
users = [
    {"user_id": 1, "name": "Purvi Patel", "email": "Purvi.Patel@kpit.com", "password": "test123", "employee_id": "142850", "role": "employee", "created_at": datetime(2025, 7, 12, 16, 39, 20, 453399)},
    {"user_id": 2, "name": "Arvindakshan V.k", "email": "arvindaksk01@kpit.com", "password": "test123", "employee_id": "102207", "role": "admin", "created_at": datetime(2025, 7, 12, 16, 39, 20, 453399)},
    {"user_id": 3, "name": "Hrishikesh Chavan", "email": "Hrishikesh.Chavan@kpit.com", "password": "test123", "employee_id": "107455", "role": "hr", "created_at": datetime(2025, 7, 12, 16, 39, 20, 453399)},
    {"user_id": 4, "name": "Amit Netke", "email": "amit.netke@kpit.com", "password": "test123", "employee_id": "101201", "role": "employee", "created_at": datetime(2025, 7, 12, 16, 57, 28, 57592)},
    {"user_id": 5, "name": "Vivek Kulkarni", "email": "vivek.kulkarni@kpit.com", "password": "test123", "employee_id": "101202", "role": "employee", "created_at": datetime(2025, 7, 12, 16, 57, 28, 57592)},
    {"user_id": 6, "name": "Sneha Iyer", "email": "sneha.iyer@kpit.com", "password": "test123", "employee_id": "101203", "role": "employee", "created_at": datetime(2025, 7, 12, 16, 57, 28, 57592)},
    {"user_id": 7, "name": "Ajay Joshi", "email": "ajay.joshi@kpit.com", "password": "test123", "employee_id": "101204", "role": "employee", "created_at": datetime(2025, 7, 12, 16, 57, 28, 57592)},
    {"user_id": 8, "name": "Ritu Sharma", "email": "ritu.sharma@kpit.com", "password": "test123", "employee_id": "101205", "role": "employee", "created_at": datetime(2025, 7, 12, 16, 57, 28, 57592)},
    {"user_id": 9, "name": "Deepak Menon", "email": "deepak.menon@kpit.com", "password": "test123", "employee_id": "120206", "role": "employee", "created_at": datetime(2025, 7, 12, 16, 57, 28, 57592)},
    {"user_id": 10, "name": "Kavya Shetty", "email": "kavya.shetty@kpit.com", "password": "test123", "employee_id": "101208", "role": "employee", "created_at": datetime(2025, 7, 12, 16, 57, 28, 57592)},
    {"user_id": 11, "name": "Yash Thakur", "email": "yash.thakur@kpit.com", "password": "test123", "employee_id": "101207", "role": "employee", "created_at": datetime(2025, 7, 12, 16, 57, 28, 57592)},
    {"user_id": 12, "name": "Pooja Nair", "email": "pooja.nair@kpit.com", "password": "test123", "employee_id": "101209", "role": "employee", "created_at": datetime(2025, 7, 12, 16, 57, 28, 57592)},
    {"user_id": 13, "name": "Manish Gupta", "email": "manish.gupta@kpit.com", "password": "test123", "employee_id": "101210", "role": "employee", "created_at": datetime(2025, 7, 12, 16, 57, 28, 57592)}
]

# Add all user objects to the session
session.add_all([UserAccount(**user) for user in users])

# Commit the session to insert data
session.commit()

print("✅ 13 users inserted into user_accounts table.")