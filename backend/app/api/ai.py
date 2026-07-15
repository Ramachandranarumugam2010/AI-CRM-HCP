from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
import re

from app.database.database import get_db

from app.ai.tools import (
    search_hcp,
    count_visits,
    get_interaction_summary
)

from app.schemas.ai import ChatRequest

from app.auth.dependencies import get_current_user
current_user=Depends(get_current_user)
router = APIRouter(
    prefix="/ai",
    tags=["AI Assistant"]
)


@router.post("/chat")
def chat(
    data: ChatRequest,
    db: Session = Depends(get_db)
):

    message = data.message
    message_lower = message.lower()

    # -----------------------------
    # Find Doctor
    # -----------------------------
    if "find" in message_lower:

        match = re.search(
            r"find\s+(.*)",
            message,
            re.IGNORECASE
        )

        if not match:
            return {
                "answer": "Please specify a doctor's name."
            }

        doctor_name = match.group(1).strip()

        hcp = search_hcp(
            db,
            doctor_name
        )

        if not hcp:
            return {
                "answer": "Doctor not found."
            }

        return {
            "answer": f"""
Doctor Found

Name: {hcp['name']}
Specialty: {hcp['specialty']}
Hospital: {hcp['hospital']}
City: {hcp['city']}
Email: {hcp['email']}
Phone: {hcp['phone']}
"""
        }

    # -----------------------------
    # Count Visits
    # -----------------------------
    if "how many visits" in message_lower:

        match = re.search(
            r"did\s+(.*?)\s+have",
            message,
            re.IGNORECASE
        )

        if not match:
            return {
                "answer": "Please specify the doctor's name."
            }

        doctor_name = match.group(1).strip()

        result = count_visits(
            db,
            doctor_name
        )

        if "error" in result:
            return {
                "answer": result["error"]
            }

        return {
            "answer":
            f"{result['doctor']} has {result['total_visits']} visit(s)."
        }

    # -----------------------------
    # Interaction Summary
    # -----------------------------
    if "summary" in message_lower or "summarize" in message_lower:

        match = re.search(
            r"(?:summary|summarize)(?:\s+for)?\s+(.*)",
            message,
            re.IGNORECASE
        )

        if not match:
            return {
                "answer": "Please specify the doctor's name."
            }

        doctor_name = match.group(1).strip()

        result = get_interaction_summary(
            db,
            doctor_name
        )

        if not result:
            return {
                "answer": "Doctor not found."
            }

        return {
            "answer": f"""
Interaction Summary

Doctor: {result['doctor']}

Total Interactions: {result['total']}

Visits: {result['visits']}

Calls: {result['calls']}
"""
        }

    # -----------------------------
    # Default
    # -----------------------------
    return {
        "answer":
        "I can help you with:\n"
        "- Find Dr. John Smith\n"
        "- How many visits did Dr. John Smith have?\n"
        "- Summarize Dr. John Smith"
    }