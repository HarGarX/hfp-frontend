import { apiClient } from './api-client';

export type TransactionType = 'expense' | 'income' | 'transfer' | 'refund' | 'adjustment';
export type TransactionStatus = 'pending' | 'completed' | 'failed' | 'cancelled' | 'reconciled';

export interface Transaction {
  id: string;
  household_id: string;
  amount: number;
  transaction_type: TransactionType;
  status: TransactionStatus;
  description: string;
  notes?: string;
  date: string;
  currency: string;
  merchant?: string;
  reference_number?: string;
  external_id?: string;
  is_recurring: boolean;
  recurring_frequency?: string;
  recurring_end_date?: string;
  tags?: string[];
  metadata?: Record<string, any>;
  account_id: string;
  transfer_account_id?: string;
  category_id?: string;
  created_by: string;
  created_at: string;
  updated_at: string;
  
  // Expanded relations (if included)
  account?: {
    id: string;
    name: string;
    account_type: string;
  };
  category?: {
    id: string;
    name: string;
    icon?: string;
    color?: string;
  };
}

export interface TransactionSummary {
  totalTransactions: number;
  totalIncome: number;
  totalExpenses: number;
  netAmount: number;
  averageTransactionAmount: number;
  transactionsByType: Record<TransactionType, number>;
  transactionsByStatus: Record<TransactionStatus, number>;
}

export interface CreateTransactionPayload {
  amount: number;
  transaction_type: TransactionType;
  description: string;
  notes?: string;
  date: string;
  currency?: string;
  merchant?: string;
  reference_number?: string;
  account_id: string;
  transfer_account_id?: string;
  category_id?: string;
  status?: TransactionStatus;
  is_recurring?: boolean;
  recurring_frequency?: string;
  recurring_end_date?: string;
  tags?: string[];
  metadata?: Record<string, any>;
}

export interface UpdateTransactionPayload {
  amount?: number;
  transaction_type?: TransactionType;
  description?: string;
  notes?: string;
  date?: string;
  currency?: string;
  merchant?: string;
  reference_number?: string;
  account_id?: string;
  transfer_account_id?: string;
  category_id?: string;
  status?: TransactionStatus;
  is_recurring?: boolean;
  recurring_frequency?: string;
  recurring_end_date?: string;
  tags?: string[];
  metadata?: Record<string, any>;
}

export interface TransactionQueryParams {
  search?: string;
  transaction_type?: TransactionType;
  status?: TransactionStatus;
  category_id?: string;
  account_id?: string;
  start_date?: string;
  end_date?: string;
  min_amount?: number;
  max_amount?: number;
  tags?: string[];
  page?: number;
  limit?: number;
}

export interface TransactionListResponse {
  transactions: Transaction[];
  total: number;
  page: number;
  limit: number;
  total_pages: number;
}

class TransactionsService {
  async getTransactions(params?: TransactionQueryParams): Promise<TransactionListResponse> {
    const queryParams = new URLSearchParams();
    
    if (params?.search) queryParams.append('search', params.search);
    if (params?.transaction_type) queryParams.append('transaction_type', params.transaction_type);
    if (params?.status) queryParams.append('status', params.status);
    if (params?.category_id) queryParams.append('category_id', params.category_id);
    if (params?.account_id) queryParams.append('account_id', params.account_id);
    if (params?.start_date) queryParams.append('start_date', params.start_date);
    if (params?.end_date) queryParams.append('end_date', params.end_date);
    if (params?.min_amount) queryParams.append('min_amount', params.min_amount.toString());
    if (params?.max_amount) queryParams.append('max_amount', params.max_amount.toString());
    if (params?.tags) params.tags.forEach(tag => queryParams.append('tags', tag));
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());

    const query = queryParams.toString();
    return apiClient.get(`/transactions${query ? `?${query}` : ''}`);
  }

  async getTransactionSummary(startDate?: string, endDate?: string): Promise<TransactionSummary> {
    const queryParams = new URLSearchParams();
    if (startDate) queryParams.append('start_date', startDate);
    if (endDate) queryParams.append('end_date', endDate);
    
    const query = queryParams.toString();
    return apiClient.get(`/transactions/summary${query ? `?${query}` : ''}`);
  }

  async getTransactionById(id: string): Promise<Transaction> {
    return apiClient.get(`/transactions/${id}`);
  }

  async createTransaction(data: CreateTransactionPayload): Promise<Transaction> {
    return apiClient.post('/transactions', data);
  }

  async updateTransaction(id: string, data: UpdateTransactionPayload): Promise<Transaction> {
    return apiClient.patch(`/transactions/${id}`, data);
  }

  async deleteTransaction(id: string): Promise<void> {
    return apiClient.delete(`/transactions/${id}`);
  }

  async updateTransactionStatus(id: string, status: TransactionStatus): Promise<Transaction> {
    return apiClient.patch(`/transactions/${id}/status`, { status });
  }

  async duplicateTransaction(id: string): Promise<Transaction> {
    return apiClient.post(`/transactions/${id}/duplicate`);
  }
}

export const transactionsService = new TransactionsService();
