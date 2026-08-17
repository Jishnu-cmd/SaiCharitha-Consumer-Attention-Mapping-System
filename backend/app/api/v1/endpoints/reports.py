from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from app.db.session import get_db
from app.models.domain import Report
from app.schemas.schemas import ReportOut
from app.services.report_generator import ReportGenerator
from app.services.behavior_engine import ConsumerBehaviorEngine
from app.services.product_scoring import ProductIntelligenceEngine
from app.services.recommendation_engine import OptimizationRecommendationEngine
from app.services.heatmap_engine import HeatmapEngine

router = APIRouter()

report_gen = ReportGenerator()
behavior_engine = ConsumerBehaviorEngine()
product_engine = ProductIntelligenceEngine()
recommendation_engine = OptimizationRecommendationEngine()
heatmap_engine = HeatmapEngine()

@router.get("", response_model=List[ReportOut])
def get_reports(db: Session = Depends(get_db)):
    return db.query(Report).order_by(Report.created_at.desc()).all()

@router.get("/{video_id}")
def get_video_intelligence_report(video_id: int, db: Session = Depends(get_db)):
    """
    Generates dynamic evidence-backed Retail Intelligence Report for a specific video.
    """
    behavior_data = behavior_engine.analyze_shoppers(video_id=video_id)
    product_data = product_engine.compute_product_scores(video_id=video_id)
    recs = recommendation_engine.generate_recommendations(video_id, behavior_data, product_data)
    heatmaps = heatmap_engine.generate_heatmaps(video_id)

    video_info = {
        'file_name': f'Store_Surveillance_Clip_{video_id:02d}.mp4',
        'duration_seconds': 180.0,
        'resolution': '1920x1080 @ 30fps'
    }

    report = report_gen.generate_full_report(
        video_id=video_id,
        video_info=video_info,
        behavior_data=behavior_data,
        product_data=product_data,
        recommendations=recs,
        heatmap_data=heatmaps
    )
    return report

@router.post("/export")
def generate_report(report_type: str, date_range: str, title: str, db: Session = Depends(get_db)):
    new_report = Report(
        title=title or f"{report_type.capitalize()} Intelligence Report",
        report_type=report_type,
        date_range=date_range,
        generated_by="Admin User",
        file_url=f"/downloads/reports/{report_type}_export.pdf"
    )
    db.add(new_report)
    db.commit()
    db.refresh(new_report)
    return new_report
