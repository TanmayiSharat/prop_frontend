/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Property, IncomeRecord, ExpenseRecord, IncomeCreate, ExpenseCreate } from './types';
import { apiService } from './apiService';
import PropertyList from './components/PropertyList';
import PropertyDetails from './components/PropertyDetails';
import IncomeSection from './components/IncomeSection';
import ExpenseSection from './components/ExpenseSection';
import { LayoutDashboard, Building2, Loader2, AlertCircle, RefreshCcw } from 'lucide-react';

export default function App() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [income, setIncome] = useState<IncomeRecord[]>([]);
  const [expenses, setExpenses] = useState<ExpenseRecord[]>([]);
  const [metrics, setMetrics] = useState<{
    total_income: number;
    total_expense: number;
    net_profit: number;
    average_expense: number;
  } | null>(null);

  const [loading, setLoading] = useState(true);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiService.getProperties();
      setProperties(data ?? []);
    } catch (err) {
      setError('Failed to load properties. Please check your API connection.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectProperty = async (property: Property) => {
    setSelectedProperty(property);
    setDetailsLoading(true);
    setError(null);
    
    try {
      const [
        incomeData, 
        expenseData, 
        totalIncome, 
        totalExpense, 
        netProfit, 
        avgExpense
      ] = await Promise.all([
        apiService.getIncome(property.property_id),
        apiService.getExpense(property.property_id),
        apiService.getTotalIncome(property.property_id),
        apiService.getTotalExpense(property.property_id),
        apiService.getNetProfit(property.property_id),
        apiService.getAverageExpense(property.property_id),
      ]);

      setIncome(incomeData ?? []);
      setExpenses(expenseData ?? []);
      setMetrics({
        total_income: totalIncome.total_income ?? 0,
        total_expense: totalExpense.total_expense ?? 0,
        net_profit: netProfit.net_profit ?? 0,
        average_expense: avgExpense.average_expense ?? 0,
      });
    } catch (err) {
      setError('Failed to load property details.');
      console.error(err);
    } finally {
      setDetailsLoading(false);
    }
  };

  const handleAddIncome = async (data: IncomeCreate) => {
    if (!selectedProperty) return;
    await apiService.postIncome(selectedProperty.property_id, data);
    // Refresh data
    handleSelectProperty(selectedProperty);
  };

  const handleAddExpense = async (data: ExpenseCreate) => {
    if (!selectedProperty) return;
    await apiService.postExpense(selectedProperty.property_id, data);
    // Refresh data
    handleSelectProperty(selectedProperty);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
              <Building2 size={24} />
            </div>
            <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              PropTrack MVP
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={fetchProperties}
              className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
              title="Refresh properties"
            >
              <RefreshCcw size={20} />
            </button>
            <div className="h-8 w-px bg-gray-200"></div>
            <div className="flex items-center gap-2 text-sm font-medium text-gray-600">
              <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">
                T
              </div>
              <span className="hidden sm:inline">Admin</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3 text-red-700">
            <AlertCircle size={20} />
            <p className="text-sm font-medium">{error}</p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar: Property List */}
          <aside className="lg:col-span-4 xl:col-span-3">
            {loading ? (
              <div className="flex flex-col items-center justify-center p-12 bg-white rounded-2xl border border-gray-200">
                <Loader2 className="animate-spin text-blue-600 mb-4" size={32} />
                <p className="text-sm text-gray-500 font-medium">Loading properties...</p>
              </div>
            ) : (
              <PropertyList 
                properties={properties} 
                selectedPropertyId={selectedProperty?.property_id ?? null}
                onSelectProperty={handleSelectProperty}
              />
            )}
          </aside>

          {/* Main Content: Details & Records */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-8">
            {!selectedProperty ? (
              <div className="flex flex-col items-center justify-center p-20 bg-white rounded-2xl border border-gray-200 border-dashed">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-300 mb-4">
                  <LayoutDashboard size={32} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">Select a Property</h3>
                <p className="text-gray-500 text-center max-w-xs">
                  Choose a property from the list to view its financial details and manage records.
                </p>
              </div>
            ) : (
              <>
                {detailsLoading ? (
                  <div className="flex flex-col items-center justify-center p-20 bg-white rounded-2xl border border-gray-200">
                    <Loader2 className="animate-spin text-blue-600 mb-4" size={32} />
                    <p className="text-sm text-gray-500 font-medium">Fetching records...</p>
                  </div>
                ) : (
                  <>
                    <PropertyDetails property={selectedProperty} metrics={metrics} />
                    
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                      <IncomeSection income={income} onAddIncome={handleAddIncome} />
                      <ExpenseSection expenses={expenses} onAddExpense={handleAddExpense} />
                    </div>
                  </>
                )}
              </>
            )}
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400 text-sm">
          <p>© 2026 PropTrack MVP. All rights reserved.</p>
          <p className="mt-1">Frontend matching backend API contract v1.0</p>
        </div>
      </footer>
    </div>
  );
}
