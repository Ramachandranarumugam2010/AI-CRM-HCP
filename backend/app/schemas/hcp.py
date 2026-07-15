from pydantic import BaseModel, EmailStr


class HCPCreate(BaseModel):
    name: str
    specialty: str
    hospital: str
    city: str | None = None
    email: EmailStr | None = None
    phone: str | None = None


class HCPResponse(HCPCreate):
    id: int

    class Config:
        from_attributes = True