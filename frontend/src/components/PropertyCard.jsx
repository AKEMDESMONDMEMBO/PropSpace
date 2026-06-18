import React, { useState } from 'react';
import { Home, MapPin, DollarSign, Image as ImageIcon } from 'lucide-react';
import { cn } from '../lib/utils';

const PropertyCard = ({ property, onClick }) => {
  const [imageError, setImageError] = useState(false);
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const handleImageError = () => {
    setImageError(true);
  };

  const getImageUrl = (url) => {
    // If it's already a full URL (http/https), return as is
    if (url.startsWith('http://') || url.startsWith('https://')) {
      return url;
    }
    // If it's a relative path like /uploads/filename, return as is
    // The vite proxy will handle it
    return url;
  };

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
    >
      <div className="relative w-full h-48 sm:h-56 md:h-64 bg-gray-200">
        {property.images && property.images.length > 0 && !imageError ? (
          <img
            src={getImageUrl(property.images[0])}
            alt={property.title}
            onError={handleImageError}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <ImageIcon className="w-16 h-16 text-gray-400" />
          </div>
        )}
        {property.images && property.images.length > 1 && (
          <div className="absolute bottom-2 right-2 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded">
            +{property.images.length - 1} more
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-1">
          {property.title}
        </h3>
        <div className="flex items-center text-gray-600 mb-2">
          <MapPin className="w-4 h-4 mr-1 flex-shrink-0" />
          <span className="text-sm truncate">
            {property.location.city}, {property.location.country}
          </span>
        </div>
        <div className="flex items-center text-gray-600 mb-2">
          <Home className="w-4 h-4 mr-1 flex-shrink-0" />
          <span className="text-sm">{property.propertyType}</span>
        </div>
        <div className="flex items-center text-green-600 font-bold">
          <DollarSign className="w-5 h-5 flex-shrink-0" />
          <span className="text-xl">{formatPrice(property.price)}</span>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
