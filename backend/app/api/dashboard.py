from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.database.database import get_db
from app.models.hcp import HCP
from app.models.interaction import Interaction
from app.auth.dependencies import get_current_user
current_user=Depends(get_current_user)
router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)


@router.get("/stats")
def dashboard_stats(
    db: Session = Depends(get_db)
):

    total_hcps = db.query(HCP).count()

    total_interactions = db.query(
        Interaction
    ).count()


    visits = db.query(
        Interaction
    ).filter(
        Interaction.interaction_type == "Visit"
    ).count()


    specialties = db.query(
        HCP.specialty,
        func.count(HCP.id)
    ).group_by(
        HCP.specialty
    ).all()


    return {
        "total_hcps": total_hcps,
        "total_interactions": total_interactions,
        "total_visits": visits,
        "specialties": [
            {
                "specialty": specialty,
                "count": count
            }
            for specialty, count in specialties
        ]
    }