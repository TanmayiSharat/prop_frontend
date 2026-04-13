/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Property } from '../types';
import { Home, User, MapPin, DollarSign } from 'lucide-react';

interface PropertyListProps {
  properties: Property[];
  selectedPropertyId: number | null;
  onSelectProperty: (property: Property) => void;
}

export default function PropertyList({ properties, selectedPropertyId, onSelectProperty }: PropertyListProps) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-xl font-semibold text-gray-800 mb-2">Properties</h2>
      {properties.length === 0 ? (
        <div className="p-8 text-center bg-gray-50 rounded-xl border border-dashed border-gray-300 text-gray-500">
          No properties found.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {properties.map((property) => (
            <button
              key={property.property_id}
              onClick={() => onSelectProperty(property)}
              className={`text-left p-4 rounded-xl border transition-all duration-200 hover:shadow-md ${
                selectedPropertyId === property.property_id
                  ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200'
                  : 'border-gray-200 bg-white hover:border-blue-300'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-gray-900 truncate pr-2">{property.name}</h3>
                <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-md uppercase tracking-wider">
                  {property.property_type}
                </span>
              </div>
              
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <MapPin size={14} className="text-gray-400 shrink-0" />
                  <span className="truncate">{property.address}, {property.city}, {property.state}</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <User size={14} className="text-gray-400 shrink-0" />
                  <span className="truncate">{property.tenant_name ?? 'Vacant'}</span>
                </div>
                
                <div className="flex items-center gap-2 font-medium text-gray-900">
                  <DollarSign size={14} className="text-green-600 shrink-0" />
                  <span>${(property.monthly_rent ?? 0).toLocaleString()}/mo</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
