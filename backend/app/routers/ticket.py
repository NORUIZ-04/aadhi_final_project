from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import StreamingResponse
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.registration import Registration
from app.models.event import MainEvent
from app.auth.security import get_current_user
from app.services.pdf_service import generate_ticket_pdf
from app.models.user import User

router = APIRouter(prefix="/ticket", tags=["Ticket"])


@router.get("/download/{registration_id}")
def download_ticket(
    registration_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    registration = db.query(Registration).filter(
        Registration.id == registration_id,
        Registration.user_id == current_user.id
    ).first()

    if not registration:
        raise HTTPException(status_code=404, detail="Registration not found")

    if registration.payment_status != "success":
        raise HTTPException(status_code=400, detail="Payment not completed")

    main_event = db.query(MainEvent).filter(
        MainEvent.id == registration.main_event_id
    ).first()

    pdf_buffer = generate_ticket_pdf(
        user=current_user,
        main_event=main_event,
        registration=registration
    )

    return StreamingResponse(
        pdf_buffer,
        media_type="application/pdf",
        headers={
            "Content-Disposition": f"attachment; filename=ticket_{registration_id}.pdf"
        }
    )