// src/contexts/DashboardContext.jsx
import { createContext, useState, useEffect, useCallback } from 'react';
import axios from 'axios';

export const DashboardContext = createContext();

export const DashboardProvider = ({ children }) => {
  const [state, setState] = useState({
    data: null,
    loading: true,
    error: null,
    lastUpdated: null,
    aiInsights: null,
    predictions: null,
    anomalies: null
  });

  const fetchAIAnalysis = useCallback(async (rawData) => {
    try {
      const response = await axios.post('/api/ai/analyze', {
        data: rawData,
        analysisTypes: ['trends', 'anomalies', 'predictions']
      });
      return response.data;
    } catch (err) {
      console.error("AI analysis failed:", err);
      return null;
    }
  }, []);

  const fetchDashboardData = useCallback(async () => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      
      const [stats, analytics, shipments] = await Promise.all([
        axios.get('/api/dashboard/stats'),
        axios.get('/api/dashboard/analytics'),
        axios.get('/api/shipments/live')
      ]);

      const rawData = {
        stats: stats.data,
        analytics: analytics.data,
        shipments: shipments.data
      };

      // Get AI insights in parallel
      const aiAnalysis = await fetchAIAnalysis(rawData);

      setState({
        data: rawData,
        loading: false,
        error: null,
        lastUpdated: new Date(),
        aiInsights: aiAnalysis?.insights || null,
        predictions: aiAnalysis?.predictions || null,
        anomalies: aiAnalysis?.anomalies || null
      });

    } catch (err) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: err.response?.data?.message || 'Failed to load dashboard data'
      }));
    }
  }, [fetchAIAnalysis]);

  useEffect(() => {
    fetchDashboardData();
    const interval = setInterval(fetchDashboardData, 30000);
    return () => clearInterval(interval);
  }, [fetchDashboardData]);

  return (
    <DashboardContext.Provider value={{
      ...state,
      refreshData: fetchDashboardData,
      getAISuggestion: async (prompt) => {
        const response = await axios.post('/api/ai/query', { prompt });
        return response.data;
      }
    }}>
      {children}
    </DashboardContext.Provider>
  );
};