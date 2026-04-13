/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Property, 
  IncomeRecord, 
  ExpenseRecord, 
  IncomeCreate, 
  ExpenseCreate 
} from './types';

const API_BASE_URL = 'https://prop-mgmt-backend-1028673672520.us-central1.run.app';

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || `HTTP error! status: ${response.status}`);
  }
  return response.json();
}

export const apiService = {
  async getProperties(): Promise<Property[]> {
    const response = await fetch(`${API_BASE_URL}/properties`);
    return handleResponse<Property[]>(response);
  },

  async getProperty(propertyId: number): Promise<Property> {
    const response = await fetch(`${API_BASE_URL}/properties/${propertyId}`);
    return handleResponse<Property>(response);
  },

  async getIncome(propertyId: number): Promise<IncomeRecord[]> {
    const response = await fetch(`${API_BASE_URL}/income/${propertyId}`);
    return handleResponse<IncomeRecord[]>(response);
  },

  async postIncome(propertyId: number, data: IncomeCreate): Promise<IncomeRecord> {
    const response = await fetch(`${API_BASE_URL}/income/${propertyId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return handleResponse<IncomeRecord>(response);
  },

  async getExpense(propertyId: number): Promise<ExpenseRecord[]> {
    const response = await fetch(`${API_BASE_URL}/expense/${propertyId}`);
    return handleResponse<ExpenseRecord[]>(response);
  },

  async postExpense(propertyId: number, data: ExpenseCreate): Promise<ExpenseRecord> {
    const response = await fetch(`${API_BASE_URL}/expense/${propertyId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return handleResponse<ExpenseRecord>(response);
  },

  async getTotalIncome(propertyId: number): Promise<{ total_income: number }> {
    const response = await fetch(`${API_BASE_URL}/properties/${propertyId}/total-income`);
    return handleResponse<{ total_income: number }>(response);
  },

  async getTotalExpense(propertyId: number): Promise<{ total_expense: number }> {
    const response = await fetch(`${API_BASE_URL}/properties/${propertyId}/total-expense`);
    return handleResponse<{ total_expense: number }>(response);
  },

  async getNetProfit(propertyId: number): Promise<{ net_profit: number }> {
    const response = await fetch(`${API_BASE_URL}/properties/${propertyId}/net-profit`);
    return handleResponse<{ net_profit: number }>(response);
  },

  async getAverageExpense(propertyId: number): Promise<{ average_expense: number }> {
    const response = await fetch(`${API_BASE_URL}/properties/${propertyId}/average-expense`);
    return handleResponse<{ average_expense: number }>(response);
  },
};
