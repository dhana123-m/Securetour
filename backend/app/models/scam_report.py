from sqlalchemy import Column, Integer, String, Text
from app.database import Base

class ScamReport(Base):

    __tablename__ = "scam_reports"

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer)
    location = Column(String(200))
    description = Column(Text)