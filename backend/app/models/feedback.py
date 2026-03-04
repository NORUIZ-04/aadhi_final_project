from sqlalchemy import Column, Integer, ForeignKey, DateTime, String
from sqlalchemy.sql import func
from app.database import Base

class Feedback(Base):
    __tablename__ = "feedbacks"

    id = Column(Integer, primary_key=True, index=True)

    registration_id = Column(Integer, ForeignKey("registrations.id", ondelete="CASCADE"))
    main_event_id = Column(Integer, index=True)
    sub_event_id = Column(Integer, nullable=True)

    rating = Column(Integer)  # 1 to 5
    review = Column(String, nullable=True)

    created_at = Column(DateTime(timezone=True), server_default=func.now())