/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Property {
  property_id: number;
  name: string;
  address: string;
  city: string;
  state: string;
  postal_code: string;
  property_type: string;
  tenant_name: string | null;
  monthly_rent: number;
}

export interface IncomeRecord {
  income_id: number;
  property_id: number;
  amount: number;
  date: string;
  description?: string | null;
}

export interface ExpenseRecord {
  expense_id: number;
  property_id: number;
  amount: number;
  date: string;
  category: string;
  vendor?: string | null;
  description?: string | null;
}

export interface IncomeCreate {
  income_id: number;
  amount: number;
  date: string;
  description?: string | null;
}

export interface ExpenseCreate {
  expense_id: number;
  amount: number;
  date: string;
  category: string;
  vendor?: string | null;
  description?: string | null;
}

export interface SummaryMetrics {
  total_income: number;
  total_expense: number;
  net_profit: number;
  average_expense: number;
}
