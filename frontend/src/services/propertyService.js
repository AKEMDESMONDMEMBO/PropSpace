import api from './api';

export const propertyService = {
  getAllProperties: async (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.city) params.append('city', filters.city);
    if (filters.minPrice) params.append('minPrice', filters.minPrice);
    if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);
    if (filters.propertyType) params.append('propertyType', filters.propertyType);

    const response = await api.get(`/properties?${params.toString()}`);
    return response.data;
  },

  getPropertyById: async (id) => {
    const response = await api.get(`/properties/${id}`);
    return response.data;
  },

  getMyProperties: async () => {
    const response = await api.get('/properties/my/listings');
    return response.data;
  },

  createProperty: async (propertyData) => {
    const isFormData = propertyData instanceof FormData;
    const config = isFormData ? {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    } : {};
    const response = await api.post('/properties', propertyData, config);
    return response.data;
  },

  updateProperty: async (id, propertyData) => {
    const isFormData = propertyData instanceof FormData;
    const config = isFormData ? {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    } : {};
    const response = await api.put(`/properties/${id}`, propertyData, config);
    return response.data;
  },

  deleteProperty: async (id) => {
    const response = await api.delete(`/properties/${id}`);
    return response.data;
  },
};
