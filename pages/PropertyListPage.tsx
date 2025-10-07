
import React, { useState, useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { getProperties } from '../services/mockApi';
import { Property, Location as LocationEnum, PropertyType } from '../types';
import PropertyCard from '../components/PropertyCard';

function useQuery() {
  const { search } = useLocation();
  return useMemo(() => new URLSearchParams(search), [search]);
}

const PropertyListPage: React.FC = () => {
  const query = useQuery();
  const [properties, setProperties] = useState<Property[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: query.get('category') || '',
    location: '',
    type: '',
    price: 500,
  });

  useEffect(() => {
    const fetchProperties = async () => {
      setIsLoading(true);
      const props = await getProperties({ category: filters.category });
      // client-side filtering for demo
      const clientFiltered = props
        .filter(p => filters.location ? p.location === filters.location : true)
        .filter(p => filters.type ? p.type === filters.type : true)
        .filter(p => p.priceSchema.weekday <= filters.price);

      setProperties(clientFiltered);
      setIsLoading(false);
    };

    fetchProperties();
  }, [filters]);

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="w-full md:w-1/4 lg:w-1/5">
            <div className="bg-white p-6 rounded-xl shadow-md sticky top-24">
              <h3 className="text-xl font-bold mb-6">تصفية البحث</h3>
              <div className="space-y-6">
                <div>
                  <label htmlFor="location" className="block text-sm font-medium text-gray-700">الموقع</label>
                  <select id="location" name="location" value={filters.location} onChange={handleFilterChange} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm rounded-md">
                    <option value="">الكل</option>
                    {Object.values(LocationEnum).map(loc => <option key={loc} value={loc}>{loc}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="type" className="block text-sm font-medium text-gray-700">النوع</label>
                  <select id="type" name="type" value={filters.type} onChange={handleFilterChange} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm rounded-md">
                    <option value="">الكل</option>
                    {Object.values(PropertyType).map(type => <option key={type} value={type}>{type}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="price" className="block text-sm font-medium text-gray-700">السعر (حتى {filters.price} د.ك)</label>
                  <input type="range" id="price" name="price" min="50" max="500" step="10" value={filters.price} onChange={handleFilterChange} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-teal-500" />
                </div>
              </div>
            </div>
          </aside>

          {/* Properties Grid */}
          <main className="w-full md:w-3/4 lg:w-4/5">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">
              {filters.category || 'كل العقارات'}
            </h1>
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                    <div key={i} className="bg-white rounded-xl shadow-lg p-4 animate-pulse">
                        <div className="w-full h-56 bg-gray-200 rounded-lg"></div>
                        <div className="mt-4 h-4 bg-gray-200 rounded w-1/4"></div>
                        <div className="mt-2 h-6 bg-gray-200 rounded w-3/4"></div>
                        <div className="mt-4 h-8 bg-gray-200 rounded w-1/2"></div>
                    </div>
                ))}
              </div>
            ) : properties.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {properties.map(prop => (
                  <PropertyCard key={prop.id} property={prop} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-xl shadow-md">
                <h2 className="text-2xl font-bold text-gray-700">لا توجد نتائج</h2>
                <p className="text-gray-500 mt-2">حاول تغيير فلاتر البحث للعثور على ما تبحث عنه.</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default PropertyListPage;
