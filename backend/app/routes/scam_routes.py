from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.models.scam_report import ScamReport

router = APIRouter(prefix="/api/scam")

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/report")
def report_scam(user_id: int, location: str, description: str,
                db: Session = Depends(get_db)):

    scam = ScamReport(
        user_id=user_id,
        location=location,
        description=description
    )

    db.add(scam)
    db.commit()

    return {"message": "Scam reported"}