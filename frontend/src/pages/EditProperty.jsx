import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { propertyService } from '../services/propertyService';
import InputField from '../components/InputField';
import { X, Upload, Image as ImageIcon } from 'lucide-react';

const EditProperty = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    city: '',
    country: '',
    propertyType: 'Apartment',
    images: '',
  });
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const navigate = useNavigate();

  const fetchProperty = async () => {
    setFetchLoading(true);
    setError('');
    try {
      const response = await propertyService.getPropertyById(id);
      const property = response.data.property;
      
      setFormData({
        title: property.title,
        description: property.description,
        price: property.price,
        city: property.location.city,
        country: property.location.country,
        propertyType: property.propertyType,
        images: property.images ? property.images.join('\n') : '',
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load property');
    } finally {
      setFetchLoading(false);
    }
  };

  useEffect(() => {
    fetchProperty();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setUploadedFiles(files);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append('title', formData.title);
      formDataToSend.append('description', formData.description);
      formDataToSend.append('price', formData.price);
      formDataToSend.append('city', formData.city);
      formDataToSend.append('country', formData.country);
      formDataToSend.append('propertyType', formData.propertyType);

      // Handle file uploads
      if (uploadedFiles.length > 0) {
        uploadedFiles.forEach(file => {
          formDataToSend.append('images', file);
        });
      } else {
        // Handle URL inputs
        const imagesArray = formData.images
          .split('\n')
          .map(url => url.trim())
          .filter(url => url.length > 0);
        formDataToSend.append('images', JSON.stringify(imagesArray));
      }

      await propertyService.updateProperty(id, formDataToSend);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update property');
    } finally {
      setLoading(false);
    }
  };

  if (fetchLoading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading property...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">Edit Listing</h1>

        <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
            <InputField
              label="Title"
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Beautiful Apartment in Downtown"
              required
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
                <span className="text-red-500 ml-1">*</span>
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your property..."
                required
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
              />
            </div>

            <InputField
              label="Price"
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="1000"
              required
              min="0"
            />

            <InputField
              label="City"
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="New York"
              required
            />

            <InputField
              label="Country"
              type="text"
              name="country"
              value={formData.country}
              onChange={handleChange}
              placeholder="USA"
              required
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Property Type
                <span className="text-red-500 ml-1">*</span>
              </label>
              <select
                name="propertyType"
                value={formData.propertyType}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
              >
                <option value="Apartment">Apartment</option>
                <option value="House">House</option>
                <option value="Studio">Studio</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Upload Images
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 sm:p-6 text-center hover:border-blue-500 transition-colors">
                <input
                  type="file"
                  multiple
                  accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
                  onChange={handleFileChange}
                  className="hidden"
                  id="file-upload"
                />
                <label
                  htmlFor="file-upload"
                  className="cursor-pointer flex flex-col items-center"
                >
                  <Upload className="w-10 h-10 sm:w-12 sm:h-12 text-gray-400 mb-2" />
                  <span className="text-xs sm:text-sm text-gray-600">
                    Click to upload images (max 5, 5MB each)
                  </span>
                  <span className="text-xs text-gray-400 mt-1">
                    JPEG, JPG, PNG, GIF, WebP
                  </span>
                </label>
              </div>
              
              {uploadedFiles.length > 0 && (
                <div className="mt-4">
                  <p className="text-sm font-medium text-gray-700 mb-2">
                    Selected Files:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {uploadedFiles.map((file, index) => (
                      <div
                        key={index}
                        className="flex items-center space-x-2 bg-blue-50 px-3 py-2 rounded-md"
                      >
                        <ImageIcon className="w-4 h-4 text-blue-600" />
                        <span className="text-xs sm:text-sm text-gray-700 truncate max-w-32">{file.name}</span>
                        <button
                          type="button"
                          onClick={() => {
                            setUploadedFiles(uploadedFiles.filter((_, i) => i !== index));
                          }}
                          className="text-red-500 hover:text-red-700 flex-shrink-0"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Or enter Image URLs (one per line)
                </label>
                <textarea
                  name="images"
                  value={formData.images}
                  onChange={handleChange}
                  placeholder="https://example.com/image1.jpg&#10;https://example.com/image2.jpg"
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
                  disabled={uploadedFiles.length > 0}
                />
                <p className="mt-1 text-xs sm:text-sm text-gray-500">
                  Enter each image URL on a new line (disabled when files are selected)
                </p>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed text-base sm:text-lg"
            >
              {loading ? 'Updating...' : 'Update Listing'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditProperty;
