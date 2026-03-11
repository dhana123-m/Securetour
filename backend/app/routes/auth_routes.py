from fastapi import APIRouter, Depends, HTTPException, Header
from sqlalchemy.orm import Session
from jose import JWTError, jwt
from pydantic import BaseModel

from app.database import SessionLocal
from app.models.user import User
from app.schemas.user_schema import UserCreate, UserLogin
from app.utils.security import hash_password, verify_password
from app.utils.jwt_handler import create_access_token

import random
import smtplib
from email.mime.text import MIMEText

SECRET_KEY = "supersecretkey"
ALGORITHM = "HS256"

router = APIRouter(prefix="/api/auth")

class VerifyEmail(BaseModel):
    email: str
    code: str

# DATABASE SESSION
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# EMAIL SENDER FUNCTION
def send_verification_email(email, code):

    sender_email = "dhanasekar112006@gmail.com"
    sender_password = "kvgc hwyb zilf kwax"

    subject = "SecureTour Email Verification"
    body = f"Your SecureTour verification code is: {code}"

    msg = MIMEText(body)
    msg["Subject"] = subject
    msg["From"] = sender_email
    msg["To"] = email

    try:
        server = smtplib.SMTP("smtp.gmail.com", 587)
        server.starttls()
        server.login(sender_email, sender_password)
        server.sendmail(sender_email, email, msg.as_string())
        server.quit()

        print("✅ Email sent successfully")

    except Exception as e:
        print("❌ Email sending failed:", e)
# REGISTER
@router.post("/register")
def register(user: UserCreate, db: Session = Depends(get_db)):

    if not user.email.endswith("@gmail.com"):
        raise HTTPException(status_code=400, detail="Only Gmail accounts allowed")

    existing_user = db.query(User).filter(User.email == user.email).first()

    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")

    verification_code = str(random.randint(100000, 999999))

    hashed_password = hash_password(user.password)

    new_user = User(
        name=user.name,
        email=user.email,
        password=hashed_password,
        phone=user.phone,
        is_verified=False,
        verification_code=verification_code
    )

    db.add(new_user)
    db.commit()

    send_verification_email(user.email, verification_code)

    return {
        "message": "Verification code sent to email"
    }


# VERIFY EMAIL
from pydantic import BaseModel

class VerifyEmail(BaseModel):
    email: str
    code: str


@router.post("/verify-email")
def verify_email(data: VerifyEmail, db: Session = Depends(get_db)):

    user = db.query(User).filter(User.email == data.email).first()

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    if user.verification_code != data.code:
        raise HTTPException(status_code=400, detail="Invalid verification code")

    user.is_verified = True
    db.commit()

    return {"message": "Email verified successfully"}

# LOGIN
@router.post("/login")
def login(user: UserLogin, db: Session = Depends(get_db)):

    db_user = db.query(User).filter(User.email == user.email).first()

    if not db_user:
        raise HTTPException(status_code=401, detail="User not found")

    if not db_user.is_verified:
        raise HTTPException(status_code=401, detail="Email not verified")

    if not verify_password(user.password, db_user.password):
        raise HTTPException(status_code=401, detail="Invalid password")

    token = create_access_token({"user_id": db_user.id})

    return {
        "access_token": token,
        "token_type": "bearer"
    }


# PROFILE
@router.get("/profile")
def get_profile(authorization: str = Header(None), db: Session = Depends(get_db)):

    if not authorization:
        raise HTTPException(status_code=401, detail="Token missing")

    try:
        token = authorization.split(" ")[1]
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])

    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid token")

    user_id = payload.get("user_id")

    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    return {
        "id": user.id,
        "name": user.name,
        "email": user.email,
        "phone": user.phone
    }