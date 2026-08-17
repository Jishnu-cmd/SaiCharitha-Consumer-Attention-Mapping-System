from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import Dict, Any, Optional
from app.db.session import get_db
from app.services.behavior_engine import ConsumerBehaviorEngine
from app.services.heatmap_engine import HeatmapEngine
from app.services.product_scoring import ProductIntelligenceEngine
from app.services.recommendation_engine import OptimizationRecommendationEngine

router = APIRouter()

behavior_engine = ConsumerBehaviorEngine()
heatmap_engine = HeatmapEngine()
product_engine = ProductIntelligenceEngine()
recommendation_engine = OptimizationRecommendationEngine()

@router.get("/{video_id}")
def get_retail_intelligence_dashboard(
    video_id: int,
    has_products: bool = Query(True, description="Whether product-level detection is supported for this video"),
    db: Session = Depends(get_db)
):
    """
    Main Manager Retail Intelligence Dashboard endpoint aggregating KPIs, behavior summary, product scores, heatmaps, and evidence-backed recommendations.
    """
    behavior_data = behavior_engine.analyze_shoppers(video_id=video_id)
    product_data = product_engine.compute_product_scores(video_id=video_id, has_product_detection=has_products)
    heatmaps = heatmap_engine.generate_heatmaps(video_id=video_id)
    recommendations = recommendation_engine.generate_recommendations(
        video_id=video_id,
        behavior_summary=behavior_data,
        product_summary=product_data
    )

    kpis = {
        'total_shoppers': behavior_data['total_shoppers'],
        'total_attention_events': behavior_data['total_attention_events'],
        'avg_dwell_time_sec': behavior_data['avg_dwell_time_sec'],
        'top_zone': behavior_data['zone_analytics'][0]['zone_name'] if behavior_data['zone_analytics'] else 'Beverages'
    }

    return {
        'status': 'success',
        'video_id': video_id,
        'video_name': f'Surveillance_Store_Clip_{video_id:02d}.mp4',
        'kpis': kpis,
        'behavior_summary': behavior_data,
        'product_scores': product_data.get('product_scores', []),
        'has_product_detection': has_products,
        'product_status_message': product_data.get('message'),
        'recommendations': recommendations,
        'heatmaps': heatmaps
    }

@router.get("/zones/{video_id}/analytics")
def get_zone_analytics(video_id: int, db: Session = Depends(get_db)):
    behavior_data = behavior_engine.analyze_shoppers(video_id=video_id)
    return {
        'video_id': video_id,
        'zone_analytics': behavior_data['zone_analytics']
    }

@router.get("/products/{video_id}/scores")
def get_product_scores(
    video_id: int,
    has_products: bool = Query(True),
    db: Session = Depends(get_db)
):
    return product_engine.compute_product_scores(video_id=video_id, has_product_detection=has_products)

@router.get("/recommendations/{video_id}")
def get_recommendations(video_id: int, db: Session = Depends(get_db)):
    behavior_data = behavior_engine.analyze_shoppers(video_id=video_id)
    product_data = product_engine.compute_product_scores(video_id=video_id)
    return {
        'video_id': video_id,
        'recommendations': recommendation_engine.generate_recommendations(video_id, behavior_data, product_data)
    }
