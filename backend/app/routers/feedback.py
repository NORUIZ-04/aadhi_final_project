from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import text, func
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.feedback import Feedback
from app.models.event import MainEvent
from app.schemas.feedback import FeedbackCreate, FeedbackResponse
from app.auth.security import get_current_user
from app.models.user import User

router = APIRouter(prefix="/feedback", tags=["Feedback"])


# ---------------------------------------
# Submit Feedback
# ---------------------------------------
@router.post("/", response_model=FeedbackResponse)
def submit_feedback(
    data: FeedbackCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    if data.rating < 1 or data.rating > 5:
        raise HTTPException(status_code=400, detail="Rating must be between 1 and 5")

    feedback = Feedback(**data.dict())
    db.add(feedback)
    db.commit()
    db.refresh(feedback)

    return feedback


# ---------------------------------------
# Advanced ML Ranking (Normalized)
# ---------------------------------------
@router.get("/ranking-advanced")
def advanced_ranking(db: Session = Depends(get_db)):

    results = db.execute(text("""
        SELECT f.main_event_id,
               AVG(f.rating) as avg_rating,
               COUNT(f.id) as feedback_count,
               COUNT(DISTINCT r.id) as attendance
        FROM feedbacks f
        JOIN registrations r ON r.main_event_id = f.main_event_id
        GROUP BY f.main_event_id
    """)).fetchall()

    if not results:
        return []

    max_attendance = max([row[3] for row in results]) or 1
    max_feedback = max([row[2] for row in results]) or 1

    ranked = []

    for row in results:
        main_event_id = row[0]
        avg_rating = float(row[1] or 0)
        feedback_count = row[2]
        attendance = row[3]

        # Normalization
        norm_attendance = attendance / max_attendance
        norm_feedback = feedback_count / max_feedback
        norm_rating = avg_rating / 5  # since rating max is 5

        # Weighted ML score
        score = (
            (0.6 * norm_rating) +
            (0.3 * norm_attendance) +
            (0.1 * norm_feedback)
        )

        ranked.append({
            "main_event_id": main_event_id,
            "score": round(score, 4),
            "avg_rating": round(avg_rating, 2),
            "attendance": attendance,
            "feedback_count": feedback_count
        })

    ranked.sort(key=lambda x: x["score"], reverse=True)

    return ranked


# ---------------------------------------
# ADMIN - View Feedback by Event
# ---------------------------------------
@router.get("/admin/{event_id}")
def get_event_feedback(event_id: int, db: Session = Depends(get_db)):

    event = db.query(MainEvent).filter(MainEvent.id == event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")

    feedbacks = db.query(Feedback).filter(
        Feedback.main_event_id == event_id
    ).all()

    return feedbacks


# ---------------------------------------
# ADMIN - Delete Feedback
# ---------------------------------------
@router.delete("/admin/{feedback_id}")
def delete_feedback(feedback_id: int, db: Session = Depends(get_db)):

    feedback = db.query(Feedback).filter(
        Feedback.id == feedback_id
    ).first()

    if not feedback:
        raise HTTPException(status_code=404, detail="Feedback not found")

    db.delete(feedback)
    db.commit()

    return {"message": "Feedback deleted successfully"}