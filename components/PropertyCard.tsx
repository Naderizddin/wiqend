
import React from 'react';
import { Link } from 'react-router-dom';
import { Property } from '../types';

interface PropertyCardProps {
  property: Property;
}

const StarIcon: React.FC<{ className: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
);


const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  return (
    <Link to={`/property/${property.id}`} className="block group">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-transform transform hover:-translate-y-2 duration-300">
        <div className="relative">
          <img className="w-full h-56 object-cover" src={property.images[0]} alt={property.name} />
          <div className="absolute top-2 left-2 bg-white px-3 py-1 rounded-full text-sm font-semibold text-gray-800 shadow">
            {property.type}
          </div>
           <div className="absolute top-2 right-2 bg-yellow-400 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center space-x-1 space-x-reverse">
            <StarIcon className="w-4 h-4" />
            <span>{property.rating}</span>
          </div>
        </div>
        <div className="p-4">
          <p className="text-sm text-gray-500">{property.location}</p>
          <h3 className="text-xl font-bold text-gray-800 mt-1 truncate group-hover:text-teal-600">{property.name}</h3>
          <p className="mt-4">
            <span className="text-2xl font-bold text-teal-600">{property.priceSchema.weekday} د.ك</span>
            <span className="text-gray-500"> / لليلة (أيام الأسبوع)</span>
          </p>
        </div>
      </div>
    </Link>
  );
};

export default PropertyCard;
