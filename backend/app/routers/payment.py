from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.registration import Registration
from app.schemas.registration import RegistrationResponse
from app.auth.security import get_current_user
from app.services.payment_service import create_razorpay_order, verify_payment_signature
from app.models.user import User

import asyncio
from app.websocket.manager import manager
router = APIRouter(prefix="/payments", tags=["Payments"])


# 1️⃣ Create Razorpay Order
@router.post("/create-order/{registration_id}")
def create_order(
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

    if registration.payment_status == "success":
        raise HTTPException(status_code=400, detail="Payment already completed")

    # 🔥 MOCK ORDER CREATION
    return {
        "order_id": f"mock_order_{registration.id}",
        "amount": int(registration.total_amount * 100),
        "currency": "INR",
        "razorpay_key": "mock_key"
    }
# 2️⃣ Verify Payment
@router.post("/verify/{registration_id}")
def verify_payment(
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

    registration.payment_status = "success"
    db.commit()

    return {"message": "Mock payment verified successfully"}

@router.post("/mock-success/{registration_id}")
async def mock_payment_success(
    registration_id: int,
    payload: dict,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    registration = db.query(Registration).filter(
        Registration.id == registration_id
    ).first()

    if not registration:
        raise HTTPException(status_code=404, detail="Registration not found")

    amount = payload.get("amount", 0)

    registration.payment_status = "success"
    db.commit()

    # 🔥 Broadcast WebSocket Event
    await manager.broadcast({
    "type": "payment_success",
    "registration_id": registration.id,
    "amount": registration.total_amount
})

    return {"message": "Payment successful"}