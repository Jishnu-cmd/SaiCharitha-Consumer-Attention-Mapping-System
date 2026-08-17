import apiClient from './api';

export const intelligenceAPI = {
  // Main Manager Retail Intelligence Dashboard payload
  getDashboard: (videoId = 1, hasProducts = true) =>
    apiClient.get(`/intelligence/${videoId}`, {
      params: { has_products: hasProducts }
    }),

  // Consumer Behavior & Customer Journeys
  getBehavior: (videoId = 1) =>
    apiClient.get(`/behavior/${videoId}`),

  // Visual Spatial Heatmaps (Movement, Attention, Shelf)
  getHeatmaps: (videoId = 1, params = {}) =>
    apiClient.get(`/heatmaps/${videoId}`, { params }),

  // Zone footfall & dwell comparison
  getZoneAnalytics: (videoId = 1) =>
    apiClient.get(`/intelligence/zones/${videoId}/analytics`),

  // Product Attractiveness Scores & Ranking
  getProductScores: (videoId = 1, hasProducts = true) =>
    apiClient.get(`/intelligence/products/${videoId}/scores`, {
      params: { has_products: hasProducts }
    }),

  // Evidence-Backed Operational Recommendations
  getRecommendations: (videoId = 1) =>
    apiClient.get(`/intelligence/recommendations/${videoId}`),

  // Comprehensive Retail Intelligence Dynamic Report
  getReport: (videoId = 1) =>
    apiClient.get(`/reports/${videoId}`),
};

export default intelligenceAPI;
