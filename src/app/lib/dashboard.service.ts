import { apiClient } from './api-client';

export interface NetWorthData {
  total: number;
  change_percentage: number;
  trend: 'up' | 'down';
}

export interface SpendingData {
  total: number;
  change_percentage: number;
  trend: 'up' | 'down';
  budget: number;
}

export interface GoalsStatsData {
  active_count: number;
  on_track_count: number;
  at_risk_count: number;
}

export interface FinancialHealthData {
  score: number;
  rating: 'poor' | 'fair' | 'good' | 'excellent';
  liquidity_percentage: number;
  debt_ratio_percentage: number;
}

export interface DashboardStats {
  net_worth: NetWorthData;
  monthly_spending: SpendingData;
  goals: GoalsStatsData;
  financial_health: FinancialHealthData;
}

export interface CashFlowDataPoint {
  name: string;
  income: number;
  expenses: number;
  net: number;
}

export interface RecentActivity {
  id: string;
  title: string;
  date: string;
  amount: number;
  type: 'income' | 'expense';
  category?: string;
  account?: string;
}

class DashboardService {
  async getDashboardStats(period: string = '30d'): Promise<DashboardStats> {
    return apiClient.get(`/dashboard/stats?period=${period}`);
  }

  async getCashFlowData(period: string = '90d'): Promise<CashFlowDataPoint[]> {
    return apiClient.get(`/dashboard/cash-flow?period=${period}`);
  }

  async getRecentActivity(limit: number = 5): Promise<RecentActivity[]> {
    return apiClient.get(`/dashboard/recent-activity?limit=${limit}`);
  }
}

export const dashboardService = new DashboardService();
