from sqlalchemy.orm import Session

from app.models.hcp import HCP
from app.models.interaction import Interaction


def search_hcp(db: Session, name: str):

    hcp = db.query(HCP).filter(
        HCP.name.ilike(f"%{name}%")
    ).first()

    if not hcp:
        return None

    return {
        "id": hcp.id,
        "name": hcp.name,
        "specialty": hcp.specialty,
        "hospital": hcp.hospital,
        "city": hcp.city,
        "email": hcp.email,
        "phone": hcp.phone,
    }


def count_visits(db: Session, hcp_name: str):

    print("Searching for:", hcp_name)

    hcp = db.query(HCP).filter(
        HCP.name.ilike(f"%{hcp_name}%")
    ).first()

    print("HCP:", hcp)

    if not hcp:
        return {
            "doctor": hcp_name,
            "total_visits": 0
        }

    interactions = db.query(Interaction).filter(
        Interaction.hcp_id == hcp.id
    ).all()

    print("Interactions:")

    for i in interactions:
        print(i.interaction_type)

    visits = db.query(Interaction).filter(
        Interaction.hcp_id == hcp.id,
        Interaction.interaction_type == "Visit"
    ).count()

    print("Visit Count:", visits)

    return {
        "doctor": hcp.name,
        "total_visits": visits
    }


def get_interaction_summary(db: Session, hcp_name: str):

    hcp = db.query(HCP).filter(
        HCP.name.ilike(f"%{hcp_name}%")
    ).first()

    if not hcp:
        return None

    interactions = db.query(
        Interaction
    ).filter(
        Interaction.hcp_id == hcp.id
    ).all()

    visits = len([
        i for i in interactions
        if i.interaction_type == "Visit"
    ])

    calls = len([
        i for i in interactions
        if i.interaction_type == "Call"
    ])

    return {
        "doctor": hcp.name,
        "total": len(interactions),
        "visits": visits,
        "calls": calls,
        "history": interactions
    }