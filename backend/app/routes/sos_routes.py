from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.models.sos import SOSAlert

router = APIRouter(prefix="/api/sos")

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/trigger")
def trigger_sos(user_id: int, latitude: float, longitude: float,
                db: Session = Depends(get_db)):

    sos = SOSAlert(
        user_id=user_id,
        latitude=latitude,
        longitude=longitude
    )

    db.add(sos)
    db.commit()

    return {"message": "SOS sent"}