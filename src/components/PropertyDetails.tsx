/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Property } from '../types';
import { MapPin, User, Home, Hash, CreditCard } from 'lucide-react';

interface PropertyDetailsProps {
  property: Property;
  metrics: {
    total_income: number;
    total_expense: number;
    net_profit: number;
    average_expense: number;
  } | null;
}

export default function PropertyDetails({ property, metrics }: PropertyDetailsProps) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold mb-1">{property.name}</h2>
            <div className="flex items-center gap-2 opacity-90 text-sm">
              <MapPin size={16} />
              <span>{property.address}, {property.city}, {property.state} {property.postal_code}</span>
            </div>
          </div>
          <div className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-lg text-sm font-medium">
            ID: {property.property_id}
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
            <div className="text-blue-600 text-xs font-bold uppercase tracking-wider mb-1">Total Income</div>
            <div className="text-2xl font-bold text-gray-900">
              ${(metrics?.total_income ?? 0).toLocaleString()}
            </div>
          </div>
          <div className="p-4 bg-red-50 rounded-xl border border-red-100">
            <div className="text-red-600 text-xs font-bold uppercase tracking-wider mb-1">Total Expenses</div>
            <div className="text-2xl font-bold text-gray-900">
              ${(metrics?.total_expense ?? 0).toLocaleString()}
            </div>
          </div>
          <div className={`p-4 rounded-xl border ${ (metrics?.net_profit ?? 0) >= 0 ? 'bg-green-50 border-green-100' : 'bg-orange-50 border-orange-100'}`}>
            <div className={`${ (metrics?.net_profit ?? 0) >= 0 ? 'text-green-600' : 'text-orange-600'} text-xs font-bold uppercase tracking-wider mb-1`}>Net Profit</div>
            <div className="text-2xl font-bold text-gray-900">
              ${(metrics?.net_profit ?? 0).toLocaleString()}
            </div>
          </div>
          <div className="p-4 bg-purple-50 rounded-xl border border-purple-100">
            <div className="text-purple-600 text-xs font-bold uppercase tracking-wider mb-1">Avg Expense</div>
            <div className="text-2xl font-bold text-gray-900">
              ${(metrics?.average_expense ?? 0).toLocaleString()}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <section>
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Property Info</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500">
                  <Home size={18} />
                </div>
                <div>
                  <div className="text-xs text-gray-500">Type</div>
                  <div className="font-medium text-gray-900">{property.property_type}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500">
                  <CreditCard size={18} />
                </div>
                <div>
                  <div className="text-xs text-gray-500">Monthly Rent</div>
                  <div className="font-medium text-gray-900">${(property.monthly_rent ?? 0).toLocaleString()}</div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Tenant Info</h3>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500">
                <User size={18} />
              </div>
              <div>
                <div className="text-xs text-gray-500">Current Tenant</div>
                <div className="font-medium text-gray-900">{property.tenant_name ?? 'Vacant'}</div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
