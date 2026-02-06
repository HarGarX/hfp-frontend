import { apiClient } from './api-client';

export type AccountType = 'checking' | 'savings' | 'credit_card' | 'investment' | 'cash' | 'loan' | 'business' | 'other';
export type AccountStatus = 'active' | 'inactive' | 'closed' | 'suspended';

export interface Account {
  id: string;
  household_id: string;
  name: string;
  description?: string;
  account_type: AccountType;
  status: AccountStatus;
  current_balance: number;
  available_balance: number;
  currency: string;
  bank_name?: string;
  account_number?: string;
  routing_number?: string;
  credit_limit?: number;
  interest_rate?: number;
  is_external: boolean;
  last_synced_at?: string;
  external_id?: string;
  created_at: string;
  updated_at: string;
}

export interface AccountSummary {
  total_balance: number;
  total_accounts: number;
  accounts_by_type: Record<string, number>;
  accounts_by_currency: Record<string, number>;
}

export interface CreateAccountPayload {
  name: string;
  description?: string;
  account_type: AccountType;
  status?: AccountStatus;
  current_balance?: number;
  available_balance?: number;
  currency?: string;
  bank_name?: string;
  account_number?: string;
  routing_number?: string;
  credit_limit?: number;
  interest_rate?: number;
}

export interface UpdateAccountPayload {
  name?: string;
  description?: string;
  status?: AccountStatus;
  bank_name?: string;
  account_number?: string;
  routing_number?: string;
  credit_limit?: number;
  interest_rate?: number;
}

export interface AccountsListResponse {
  accounts: Account[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

class AccountsService {
  async getAccounts(params?: {
    search?: string;
    account_type?: AccountType;
    status?: AccountStatus;
    page?: number;
    limit?: number;
  }): Promise<AccountsListResponse> {
    const queryParams = new URLSearchParams();
    if (params?.search) queryParams.append('search', params.search);
    if (params?.account_type) queryParams.append('account_type', params.account_type);
    if (params?.status) queryParams.append('status', params.status);
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());

    const query = queryParams.toString();
    return apiClient.get(`/accounts${query ? `?${query}` : ''}`);
  }

  async getAccountSummary(): Promise<AccountSummary> {
    return apiClient.get('/accounts/summary');
  }

  async getAccountById(id: string): Promise<Account> {
    return apiClient.get(`/accounts/${id}`);
  }

  async createAccount(data: CreateAccountPayload): Promise<Account> {
    return apiClient.post('/accounts', data);
  }

  async updateAccount(id: string, data: UpdateAccountPayload): Promise<Account> {
    return apiClient.patch(`/accounts/${id}`, data);
  }

  async updateBalance(id: string, currentBalance: number, availableBalance?: number): Promise<Account> {
    return apiClient.patch(`/accounts/${id}/balance`, {
      current_balance: currentBalance,
      available_balance: availableBalance,
    });
  }

  async deleteAccount(id: string): Promise<void> {
    return apiClient.delete(`/accounts/${id}`);
  }
}

export const accountsService = new AccountsService();
