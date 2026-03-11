from sqlalchemy import Column, Integer, Float, ForeignKey
from app.database import Base

class SOSAlert(Base):

    __tablename__ = "sos_alerts"

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    latitude = Column(Float)
    longitude = Column(Float)