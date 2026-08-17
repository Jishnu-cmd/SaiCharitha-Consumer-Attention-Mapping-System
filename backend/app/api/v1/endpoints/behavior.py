from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import Dict, Any, Optional
from app.db.session import get_db
from app.services.behavior_engine import ConsumerBehaviorEngine

router = APIRouter()
behavior_engine = ConsumerBehaviorEngine()

@router.get("/{video_id}")
def get_behavior_analytics(
    video_id: int,
    db: Session = Depends(get_db)
):
    """
    Returns consumer behavior analysis, customer journeys, zone traffic, dwell times, and detected patterns.
    """
    analysis = behavior_engine.analyze_shoppers(video_id=video_id)
    return analysis
