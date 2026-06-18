import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { propertyService } from '../services/propertyService';
import { MapPin, Home, DollarSign, ArrowLeft, User, Image as ImageIcon } from 'lucide-react';

const PropertyDetails = () => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [mainImageError, setMainImageError] = useState(false);
  const [galleryErrors, setGalleryErrors] = useState({});
  const navigate = useNavigate();

  const fetchProperty = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await propertyService.getPropertyById(id);
      setProperty(response.data.property);
    } catch (err) {
      setError('Failed to load property details');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperty();
  }, [id]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const getImageUrl = (url) => {
    if (url.startsWith('http://') || url.startsWith('https://')) {
      return url;
    }
    return url;
  };

  const handleMainImageError = () => {
    setMainImageError(true);
  };

  const handleGalleryImageError = (index) => {
    setGalleryErrors(prev => ({ ...prev, [index]: true }));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading property details...</p>
        </div>
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error || 'Property not found'}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="relative w-full h-64 sm:h-80 md:h-96 bg-gray-200">
            {property.images && property.images.length > 0 && !mainImageError ? (
              <img
                src={getImageUrl(property.images[0])}
                alt={property.title}
                onError={handleMainImageError}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <ImageIcon className="w-24 h-24 text-gray-400" />
              </div>
            )}
          </div>

          <div className="p-6">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">{property.title}</h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <div className="flex items-center space-x-2 text-gray-600">
                <MapPin className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm sm:text-base truncate">
                  {property.location.city}, {property.location.country}
                </span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600">
                <Home className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm sm:text-base">{property.propertyType}</span>
              </div>
              <div className="flex items-center space-x-2 text-green-600 font-bold">
                <DollarSign className="w-6 h-6 flex-shrink-0" />
                <span className="text-lg sm:text-2xl">{formatPrice(property.price)}</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600">
                <User className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm sm:text-base truncate">Listed by: {property.author?.username || 'Unknown'}</span>
              </div>
            </div>

            <div className="border-t pt-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Description</h2>
              <p className="text-gray-600 leading-relaxed">{property.description}</p>
            </div>

            {property.images && property.images.length > 1 && (
              <div className="border-t pt-6 mt-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-3">Gallery</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {property.images.slice(1).map((image, index) => (
                    !galleryErrors[index] ? (
                      <img
                        key={index}
                        src={getImageUrl(image)}
                        alt={`${property.title} ${index + 2}`}
                        onError={() => handleGalleryImageError(index)}
                        className="w-full h-32 sm:h-40 object-cover rounded-md cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    ) : (
                      <div key={index} className="w-full h-32 sm:h-40 bg-gray-200 rounded-md flex items-center justify-center">
                        <ImageIcon className="w-8 h-8 text-gray-400" />
                      </div>
                    )
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
