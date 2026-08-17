from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from app.db.session import get_db
from app.models.domain import SpatialHeatmapPoint
from app.schemas.schemas import HeatmapPointOut
from app.services.heatmap_engine import HeatmapEngine

router = APIRouter()
heatmap_engine = HeatmapEngine()

@router.get("")
def get_heatmap(store_id: Optional[int] = None, zone_name: Optional[str] = None, db: Session = Depends(get_db)):
    query = db.query(SpatialHeatmapPoint)
    if store_id:
        query = query.filter(SpatialHeatmapPoint.store_id == store_id)
    if zone_name:
        query = query.filter(SpatialHeatmapPoint.zone_name == zone_name)
    return query.limit(300).all()

@router.get("/{video_id}")
def get_video_heatmaps(
    video_id: int,
    metric_type: Optional[str] = Query(None, description="movement, attention, or shelf"),
    zone_id: Optional[str] = Query(None),
    time_range: Optional[str] = Query(None),
    db: Session = Depends(get_db)
):
    """
    Returns movement, attention, and shelf engagement visual heatmap coordinate points for a video.
    """
    heatmaps = heatmap_engine.generate_heatmaps(
        video_id=video_id,
        metric_type=metric_type,
        zone_id=zone_id,
        time_range=time_range
    )
    return {
        'video_id': video_id,
        'filter_metric': metric_type or 'all',
        'filter_zone': zone_id or 'all',
        'heatmaps': heatmaps
    }
