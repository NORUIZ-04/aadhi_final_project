from pydantic import BaseModel

class FeedbackCreate(BaseModel):
    registration_id: int
    main_event_id: int
    sub_event_id: int | None = None
    rating: int
    review: str | None = None

class FeedbackResponse(FeedbackCreate):
    id: int

    class Config:
        from_attributes = True