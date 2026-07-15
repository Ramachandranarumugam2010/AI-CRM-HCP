from sqlalchemy import Column, Integer, String, Date, ForeignKey
from sqlalchemy.orm import relationship

from app.database.database import Base


class Interaction(Base):

    __tablename__ = "interactions"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    hcp_id = Column(
        Integer,
        ForeignKey("hcps.id"),
        nullable=False
    )

    interaction_type = Column(
        String(50),
        nullable=False
    )

    interaction_date = Column(
        Date,
        nullable=False
    )

    notes = Column(
        String(500)
    )


    # Many interactions belong to one HCP
    hcp = relationship(
        "HCP",
        back_populates="interactions"
    )