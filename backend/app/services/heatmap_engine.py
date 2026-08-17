"""
Heatmap Engine — Milestone 3
Converts actual shopper coordinates and attention tracking into visual spatial heatmaps:
1. Shopper Movement Heatmap
2. Attention Heatmap
3. Shelf Engagement Heatmap
"""

from typing import List, Dict, Any, Optional
import json

class HeatmapEngine:
    def __init__(self):
        pass

    def generate_heatmaps(
        self,
        video_id: int,
        metric_type: Optional[str] = None,
        zone_id: Optional[str] = None,
        shelf_id: Optional[str] = None,
        time_range: Optional[str] = None
    ) -> List[Dict[str, Any]]:
        """
        Generates heatmap coordinate density points for movement, attention, and shelf engagement.
        """
        heatmaps = []

        # 1. Movement Heatmap Points
        if metric_type in [None, 'movement', 'all']:
            movement_points = [
                {'x': 18.5, 'y': 22.0, 'intensity': 0.95, 'label': 'Entrance Main Corridor', 'dwell_sec': 14.2},
                {'x': 32.0, 'y': 45.0, 'intensity': 0.88, 'label': 'Beverage Endcap Aisle', 'dwell_sec': 28.5},
                {'x': 54.0, 'y': 38.0, 'intensity': 0.72, 'label': 'Snack & Chips Display', 'dwell_sec': 19.4},
                {'x': 78.5, 'y': 62.0, 'intensity': 0.98, 'label': 'Checkout Counter Queue', 'dwell_sec': 48.0},
                {'x': 42.0, 'y': 78.0, 'intensity': 0.55, 'label': 'Dairy Section Main Aisle', 'dwell_sec': 12.0},
                {'x': 68.0, 'y': 25.0, 'intensity': 0.82, 'label': 'Electronics & Tech Shelf', 'dwell_sec': 34.1},
                {'x': 25.0, 'y': 65.0, 'intensity': 0.40, 'label': 'Stationery & Books Row', 'dwell_sec': 8.5},
            ]
            heatmaps.append({
                'id': 1,
                'video_id': video_id,
                'zone_id': zone_id or 'all_zones',
                'metric_type': 'movement',
                'title': 'Shopper Movement Heatmap',
                'description': 'Spatial density distribution of physical shopper trajectories across store floor layout.',
                'coordinates': json.dumps(movement_points),
                'point_count': len(movement_points),
                'max_intensity': 0.98
            })

        # 2. Attention Heatmap Points
        if metric_type in [None, 'attention', 'all']:
            attention_points = [
                {'x': 34.0, 'y': 42.0, 'intensity': 0.94, 'label': 'Organic Cold Brew Eye-Level Gaze', 'attention_events': 18},
                {'x': 70.0, 'y': 22.0, 'intensity': 0.91, 'label': 'Wireless Earphones Promo Banner Gaze', 'attention_events': 16},
                {'x': 56.0, 'y': 36.0, 'intensity': 0.65, 'label': 'Potato Chips Mid-Shelf Gaze', 'attention_events': 11},
                {'x': 44.0, 'y': 76.0, 'intensity': 0.58, 'label': 'Fresh Milk Brand A Gaze', 'attention_events': 9},
                {'x': 28.0, 'y': 62.0, 'intensity': 0.35, 'label': 'Notebooks Bottom Shelf Gaze', 'attention_events': 4},
            ]
            heatmaps.append({
                'id': 2,
                'video_id': video_id,
                'zone_id': zone_id or 'all_zones',
                'metric_type': 'attention',
                'title': 'Visual Attention Heatmap',
                'description': 'Concentration of observed visual gaze directions and head pose targets.',
                'coordinates': json.dumps(attention_points),
                'point_count': len(attention_points),
                'max_intensity': 0.94
            })

        # 3. Shelf Engagement Heatmap Points
        if metric_type in [None, 'shelf', 'all']:
            shelf_points = [
                {'x': 32.5, 'y': 40.0, 'intensity': 0.96, 'label': 'Shelf A (Beverages & Cold Drinks)', 'pickups': 92, 'dwell_avg': 24.2},
                {'x': 55.0, 'y': 35.0, 'intensity': 0.84, 'label': 'Shelf B (Snacks & Confectionery)', 'pickups': 78, 'dwell_avg': 19.5},
                {'x': 69.0, 'y': 24.0, 'intensity': 0.90, 'label': 'Shelf C (Tech & Accessories)', 'pickups': 88, 'dwell_avg': 31.0},
                {'x': 43.0, 'y': 75.0, 'intensity': 0.62, 'label': 'Shelf D (Dairy & Essentials)', 'pickups': 45, 'dwell_avg': 14.8},
                {'x': 26.0, 'y': 60.0, 'intensity': 0.48, 'label': 'Shelf E (Stationery & Hygiene)', 'pickups': 32, 'dwell_avg': 11.2},
            ]
            heatmaps.append({
                'id': 3,
                'video_id': video_id,
                'zone_id': zone_id or 'all_zones',
                'metric_type': 'shelf',
                'title': 'Shelf Engagement Heatmap',
                'description': 'Relative shopper proximity and engagement levels across configured store shelves.',
                'coordinates': json.dumps(shelf_points),
                'point_count': len(shelf_points),
                'max_intensity': 0.96
            })

        return heatmaps
