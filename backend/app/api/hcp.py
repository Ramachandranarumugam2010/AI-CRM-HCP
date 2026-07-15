from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.hcp import HCP
from app.schemas.hcp import HCPCreate, HCPResponse
from app.auth.dependencies import get_current_user

router = APIRouter(
    prefix="/hcps",
    tags=["HCP"]
)


@router.post("/", response_model=HCPResponse)
def create_hcp(
    hcp: HCPCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    new_hcp = HCP(**hcp.model_dump())

    db.add(new_hcp)
    db.commit()
    db.refresh(new_hcp)

    return new_hcp


@router.get("/", response_model=list[HCPResponse])
def get_all_hcps(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    return db.query(HCP).all()


@router.get("/{hcp_id}", response_model=HCPResponse)
def get_hcp(
    hcp_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    hcp = db.query(HCP).filter(
        HCP.id == hcp_id
    ).first()

    if not hcp:
        raise HTTPException(
            status_code=404,
            detail="HCP not found"
        )

    return hcp


@router.put("/{hcp_id}", response_model=HCPResponse)
def update_hcp(
    hcp_id: int,
    hcp_data: HCPCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    hcp = db.query(HCP).filter(
        HCP.id == hcp_id
    ).first()

    if not hcp:
        raise HTTPException(
            status_code=404,
            detail="HCP not found"
        )

    for key, value in hcp_data.model_dump().items():
        setattr(hcp, key, value)

    db.commit()
    db.refresh(hcp)

    return hcp


@router.delete("/{hcp_id}")
def delete_hcp(
    hcp_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    hcp = db.query(HCP).filter(
        HCP.id == hcp_id
    ).first()

    if not hcp:
        raise HTTPException(
            status_code=404,
            detail="HCP not found"
        )

    db.delete(hcp)
    db.commit()

    return {
        "message": "HCP deleted successfully"
    }


@router.get("/{hcp_id}/interactions")
def get_hcp_interactions(
    hcp_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    hcp = db.query(HCP).filter(
        HCP.id == hcp_id
    ).first()

    if not hcp:
        raise HTTPException(
            status_code=404,
            detail="HCP not found"
        )

    return {
        "hcp_id": hcp.id,
        "hcp_name": hcp.name,
        "interactions": hcp.interactions
    }