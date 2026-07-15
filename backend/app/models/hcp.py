from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import relationship

from app.database.database import Base


class HCP(Base):
    __tablename__ = "hcps"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String(100), nullable=False)

    specialty = Column(String(100), nullable=False)

    hospital = Column(String(150), nullable=False)

    city = Column(String(100))

    email = Column(String(100))

    phone = Column(String(20))


    # One HCP can have many interactions
    interactions = relationship(
        "Interaction",
        back_populates="hcp",
        cascade="all, delete"
    )