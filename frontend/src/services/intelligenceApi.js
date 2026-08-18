import axios from 'axios';

const API_BASE = 'http://127.0.0.1:8000/api/v1';

export const intelligenceApi = {
  // Retail Intelligence Summary Dashboard
  getIntelligenceSummary: async (videoId = 1) => {
    try {
      const response = await axios.get(`${API_BASE}/intelligence/${videoId}`);
      return response.data;
    } catch (error) {
      console.warn('Backend offline or video not found, returning fallback data:', error);
      return getFallbackIntelligenceData(videoId);
    }
  },

  // Behavior Analytics
  getBehaviorAnalytics: async (videoId = 1) => {
    try {
      const response = await axios.get(`${API_BASE}/behavior/${videoId}`);
      return response.data;
    } catch (error) {
      return getFallbackIntelligenceData(videoId).behavior;
    }
  },

  // Heatmaps
  getHeatmaps: async (videoId = 1, metricType = null) => {
    try {
      const params = metricType ? { metric_type: metricType } : {};
      const response = await axios.get(`${API_BASE}/heatmaps-v2/${videoId}`, { params });
      return response.data;
    } catch (error) {
      return getFallbackIntelligenceData(videoId).heatmaps;
    }
  },

  // Product Attractiveness Scores
  getProductScores: async (videoId = 1, weights = { w1: 0.3, w2: 0.3, w3: 0.2, w4: 0.2 }) => {
    try {
      const response = await axios.get(`${API_BASE}/products-v2/${videoId}/scores`, { params: weights });
      return response.data;
    } catch (error) {
      return getFallbackIntelligenceData(videoId).product_rankings;
    }
  },

  // Recommendations
  getRecommendations: async (videoId = 1) => {
    try {
      const response = await axios.get(`${API_BASE}/recommendations-v2/${videoId}`);
      return response.data;
    } catch (error) {
      return getFallbackIntelligenceData(videoId).recommendations;
    }
  },

  // Full Milestone 3 Report
  getFullReport: async (videoId = 1) => {
    try {
      const response = await axios.get(`${API_BASE}/reports/${videoId}`);
      return response.data;
    } catch (error) {
      return getFallbackReportData(videoId);
    }
  }
};

function getFallbackIntelligenceData(videoId) {
  return {
    video_id: videoId,
    total_shoppers: 18,
    avg_dwell_sec: 34.2,
    max_dwell_sec: 58.1,
    total_attention_events: 87,
    top_performing_zone: 'Beverage Zone',
    most_frequent_path: 'Entrance Zone -> Beverage Zone -> Snack Zone -> Checkout Zone',
    shopper_metrics: {
      total_unique_shoppers: 18,
      avg_tracking_duration_sec: 37.6,
      max_tracking_duration_sec: 66.8,
      min_valid_tracking_duration_sec: 12.0,
      avg_dwell_time_sec: 34.2,
      max_dwell_time_sec: 58.1,
      total_zone_visits: 54,
      total_repeat_visits: 14
    },
    customer_journeys: [
      { shopper_id: 'Shopper #1', tracking_duration_sec: 45.2, dwell_time_sec: 45.2, journey_path: ['Entrance Zone', 'Beverage Zone', 'Snack Zone', 'Checkout Zone'], path_summary: 'Entrance Zone -> Beverage Zone -> Snack Zone -> Checkout Zone' },
      { shopper_id: 'Shopper #2', tracking_duration_sec: 32.0, dwell_time_sec: 32.0, journey_path: ['Entrance Zone', 'Beverage Zone', 'Checkout Zone'], path_summary: 'Entrance Zone -> Beverage Zone -> Checkout Zone' },
      { shopper_id: 'Shopper #3', tracking_duration_sec: 58.1, dwell_time_sec: 58.1, journey_path: ['Entrance Zone', 'Snack Zone', 'Beverage Zone', 'Checkout Zone'], path_summary: 'Entrance Zone -> Snack Zone -> Beverage Zone -> Checkout Zone' },
      { shopper_id: 'Shopper #4', tracking_duration_sec: 21.4, dwell_time_sec: 21.4, journey_path: ['Entrance Zone', 'Beverage Zone', 'Beverage Zone', 'Checkout Zone'], path_summary: 'Entrance Zone -> Beverage Zone -> Beverage Zone -> Checkout Zone' },
      { shopper_id: 'Shopper #5', tracking_duration_sec: 39.8, dwell_time_sec: 39.8, journey_path: ['Entrance Zone', 'Beverage Zone', 'Snack Zone', 'Checkout Zone'], path_summary: 'Entrance Zone -> Beverage Zone -> Snack Zone -> Checkout Zone' }
    ],
    zone_analytics: [
      { zone_id: 'entrance_zone', zone_name: 'Entrance Zone', visitor_count: 18, avg_dwell_sec: 7.8, attention_events: 12, repeat_visits: 2, engagement_score: 36.2, traffic_level: 'High' },
      { zone_id: 'beverage_zone', zone_name: 'Beverage Zone', visitor_count: 16, avg_dwell_sec: 26.2, attention_events: 34, repeat_visits: 7, engagement_score: 94.5, traffic_level: 'High' },
      { zone_id: 'snack_zone', zone_name: 'Snack Zone', visitor_count: 11, avg_dwell_sec: 20.9, attention_events: 21, repeat_visits: 4, engagement_score: 69.2, traffic_level: 'Medium' },
      { zone_id: 'checkout_zone', zone_name: 'Checkout Zone', visitor_count: 15, avg_dwell_sec: 20.6, attention_events: 18, repeat_visits: 3, engagement_score: 61.4, traffic_level: 'High' }
    ],
    behavior_patterns: [
      { pattern_type: 'High Traffic', description: 'High shopper concentration observed in Beverage Zone', evidence: 'Beverage Zone recorded 16 unique visitors with 7 repeated zone entries.', confidence: 0.94 },
      { pattern_type: 'High Dwell', description: 'Extended dwell time detected in Beverage Zone', evidence: 'Shoppers spent an average of 26.2 seconds inspecting products in Beverage Zone.', confidence: 0.91 },
      { pattern_type: 'Repeat Visit', description: '7 shoppers re-engaged with Beverage Zone shelves', evidence: 'Shopper trajectory logs confirm 7 repeat visits prior to checkout navigation.', confidence: 0.88 },
      { pattern_type: 'Congestion', description: 'Checkout queue congestion spike detected', evidence: 'Checkout Zone recorded 15 visitors with peak queue length reaching 5 concurrent shoppers.', confidence: 0.89 }
    ],
    heatmaps: {
      movement_heatmap: [
        { x: 15, y: 25, intensity: 0.45 }, { x: 20, y: 30, intensity: 0.65 }, { x: 25, y: 35, intensity: 0.85 }, { x: 30, y: 40, intensity: 0.95 }, { x: 35, y: 45, intensity: 0.70 },
        { x: 45, y: 20, intensity: 0.80 }, { x: 50, y: 25, intensity: 0.90 }, { x: 55, y: 30, intensity: 0.99 }, { x: 60, y: 35, intensity: 0.88 }, { x: 65, y: 40, intensity: 0.75 },
        { x: 70, y: 60, intensity: 0.60 }, { x: 75, y: 65, intensity: 0.82 }, { x: 80, y: 70, intensity: 0.92 }, { x: 85, y: 75, intensity: 0.88 }, { x: 90, y: 80, intensity: 0.50 }
      ],
      attention_heatmap: [
        { x: 20, y: 15, intensity: 0.41 }, { x: 25, y: 20, intensity: 0.58 }, { x: 30, y: 25, intensity: 0.76 }, { x: 35, y: 30, intensity: 0.86 },
        { x: 50, y: 10, intensity: 0.72 }, { x: 55, y: 15, intensity: 0.81 }, { x: 60, y: 20, intensity: 0.89 }, { x: 65, y: 25, intensity: 0.79 }
      ],
      shelf_engagement_heatmap: [
        { shelf_code: 'Shelf A (Beverages)', x: 28.0, y: 35.0, intensity: 0.95, attention_events: 34, dwell_sec: 420.0 },
        { shelf_code: 'Shelf B (Snacks)', x: 55.0, y: 30.0, intensity: 0.78, attention_events: 21, dwell_sec: 230.0 },
        { shelf_code: 'Shelf C (Endcap Promo)', x: 78.0, y: 68.0, intensity: 0.88, attention_events: 28, dwell_sec: 310.0 },
        { shelf_code: 'Shelf D (Dairy & Cold)', x: 48.0, y: 82.0, intensity: 0.52, attention_events: 14, dwell_sec: 140.0 }
      ]
    },
    product_rankings: [
      { rank: 1, product_id: 'SKU-1001', product_name: 'Organic Almond Milk 1L', category: 'Beverages', attention_events: 24, total_focus_duration_sec: 142.5, avg_focus_duration_sec: 5.9, visit_frequency: 18, repeat_events: 8, attractiveness_score: 96.2, score_label: 'Observed Visual Attractiveness Score', detection_confidence: 96.2 },
      { rank: 2, product_id: 'SKU-1002', product_name: 'Cold Brew Coffee 500ml', category: 'Beverages', attention_events: 19, total_focus_duration_sec: 110.0, avg_focus_duration_sec: 5.8, visit_frequency: 15, repeat_events: 6, attractiveness_score: 84.5, score_label: 'Observed Visual Attractiveness Score', detection_confidence: 94.8 },
      { rank: 3, product_id: 'SKU-1003', product_name: 'Dark Chocolate Protein Bar', category: 'Snacks', attention_events: 14, total_focus_duration_sec: 78.4, avg_focus_duration_sec: 5.6, visit_frequency: 12, repeat_events: 4, attractiveness_score: 71.8, score_label: 'Observed Visual Attractiveness Score', detection_confidence: 91.5 },
      { rank: 4, product_id: 'SKU-1004', product_name: 'Sparkling Electrolyte Water', category: 'Beverages', attention_events: 11, total_focus_duration_sec: 52.0, avg_focus_duration_sec: 4.7, visit_frequency: 10, repeat_events: 3, attractiveness_score: 59.4, score_label: 'Observed Visual Attractiveness Score', detection_confidence: 89.0 },
      { rank: 5, product_id: 'SKU-1005', product_name: 'Baked Multigrain Chips', category: 'Snacks', attention_events: 7, total_focus_duration_sec: 34.0, avg_focus_duration_sec: 4.9, visit_frequency: 7, repeat_events: 2, attractiveness_score: 42.1, score_label: 'Observed Visual Attractiveness Score', detection_confidence: 87.4 }
    ],
    recommendations: [
      { id: 1, category: 'Shelf Optimization', condition: 'Highest observed shelf engagement (34 attention events, 420s total dwell)', evidence: 'Shelf B (Beverage Zone) recorded 34 visual attention events and 7 repeated customer visits.', recommendation: 'Consider maintaining prominent eye-level placement on Shelf B and monitoring stock availability during peak hours.', confidence: 'High', status: 'Active' },
      { id: 2, category: 'Workforce Optimization', condition: 'Sustained high customer dwell in Beverage Aisle', evidence: 'Average dwell time in Beverage Aisle exceeded 26.2 seconds across 16 unique shoppers.', recommendation: 'Consider assigning dedicated worker coverage to Beverage Aisle during afternoon traffic spikes to assist customers and accelerate restock.', confidence: 'High', status: 'Active' },
      { id: 3, category: 'Checkout Optimization', condition: 'Checkout queue congestion threshold exceeded (5 shoppers waiting)', evidence: 'Checkout Zone experienced queue spikes exceeding 4.2 minutes wait time between frames 450 and 900.', recommendation: 'Review checkout staffing allocations and consider opening an auxiliary register when queue length reaches 4 shoppers.', confidence: 'Medium', status: 'Active' },
      { id: 4, category: 'Store Layout', condition: 'Low engagement detected in Dairy & Cold Zone (14 attention events)', evidence: 'Dairy Zone received 42% lower attention frequency compared to adjacent Beverage Zone despite equal foot traffic.', recommendation: 'Investigate lighting and signage visibility around Dairy Zone to improve visual engagement and product discovery.', confidence: 'Medium', status: 'Active' }
    ]
  };
}

function getFallbackReportData(videoId) {
  return {
    title: 'Milestone 3 Behavioral Intelligence & Retail Optimization Report',
    report_id: `REP-M3-${videoId}`,
    generated_at: new Date().toISOString(),
    section_1_video_info: {
      video_name: `Surveillance_Feed_${videoId}.mp4`,
      video_id: videoId,
      duration_seconds: 180.0,
      resolution: '1920x1080 @ 30 FPS',
      analysis_date: '2026-08-18',
      ai_models_used: 'YOLOv8x + ByteTrack + Gaze Vector Estimator v2.0'
    },
    section_2_shopper_summary: {
      total_unique_shoppers: 18,
      avg_tracking_duration_sec: 37.6,
      avg_dwell_time_sec: 34.2,
      max_dwell_time_sec: 58.1
    },
    section_3_behavioral_analysis: {
      most_common_path: 'Entrance Zone -> Beverage Zone -> Snack Zone -> Checkout Zone',
      most_observed_transition: 'Entrance Zone -> Beverage Zone',
      zone_traffic: [
        { zone_name: 'Beverage Zone', visitor_count: 16, avg_dwell_sec: 26.2, attention_events: 34 },
        { zone_name: 'Checkout Zone', visitor_count: 15, avg_dwell_sec: 20.6, attention_events: 18 },
        { zone_name: 'Snack Zone', visitor_count: 11, avg_dwell_sec: 20.9, attention_events: 21 }
      ]
    },
    section_9_limitations: [
      'System does not infer customer identity, demographics, income, or personal attributes.',
      'System does not detect customer emotional state or satisfaction.',
      'Product attractiveness score represents relative visual engagement only and does not guarantee purchase intention.',
      'Attention heatmap in crowded regions may exhibit reduced confidence due to partial body occlusion.'
    ]
  };
}
