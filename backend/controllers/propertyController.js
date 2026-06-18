const propertyRepository = require('../repository/propertyRepository');

// Get All Properties (Public)
exports.getAllProperties = async (req, res) => {
  try {
    const { city, minPrice, maxPrice, propertyType } = req.query;

    const filters = {};
    if (city) filters.city = city;
    if (minPrice) filters.minPrice = parseFloat(minPrice);
    if (maxPrice) filters.maxPrice = parseFloat(maxPrice);
    if (propertyType) filters.propertyType = propertyType;

    const properties = await propertyRepository.findAll(filters);

    res.status(200).json({
      success: true,
      count: properties.length,
      data: { properties }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

// Get Single Property
exports.getPropertyById = async (req, res) => {
  try {
    const property = await propertyRepository.findById(req.params.id);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    res.status(200).json({
      success: true,
      data: { property }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

// Get User's Properties (Private)
exports.getMyProperties = async (req, res) => {
  try {
    const properties = await propertyRepository.findByAuthor(req.user.id);

    res.status(200).json({
      success: true,
      count: properties.length,
      data: { properties }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

// Create Property
exports.createProperty = async (req, res) => {
  try {
    const { title, description, price, city, country, propertyType, images } = req.body;

    // Handle uploaded files
    let imageUrls = [];
    if (req.files && req.files.length > 0) {
      imageUrls = req.files.map(file => `/uploads/${file.filename}`);
    } else if (images) {
      // Handle URL inputs
      imageUrls = Array.isArray(images) ? images : images.split('\n').map(url => url.trim()).filter(url => url.length > 0);
    }

    const propertyData = {
      title,
      description,
      price: parseFloat(price),
      location: { city, country },
      propertyType,
      images: imageUrls,
      author: req.user.id
    };

    const property = await propertyRepository.create(propertyData);

    res.status(201).json({
      success: true,
      message: 'Property created successfully',
      data: { property }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

// Update Property
exports.updateProperty = async (req, res) => {
  try {
    const { title, description, price, city, country, propertyType, images } = req.body;

    const updateData = {};
    if (title !== undefined) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (price !== undefined) updateData.price = parseFloat(price);
    if (city !== undefined || country !== undefined) {
      updateData.location = {};
      if (city !== undefined) updateData.location.city = city;
      if (country !== undefined) updateData.location.country = country;
    }
    if (propertyType !== undefined) updateData.propertyType = propertyType;

    // Handle uploaded files
    if (req.files && req.files.length > 0) {
      updateData.images = req.files.map(file => `/uploads/${file.filename}`);
    } else if (images !== undefined) {
      // Handle URL inputs
      updateData.images = Array.isArray(images) ? images : images.split('\n').map(url => url.trim()).filter(url => url.length > 0);
    }

    const property = await propertyRepository.updateById(
      req.params.id,
      updateData,
      req.user.id
    );

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found or you are not the author'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Property updated successfully',
      data: { property }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

// Delete Property
exports.deleteProperty = async (req, res) => {
  try {
    const property = await propertyRepository.deleteById(req.params.id, req.user.id);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found or you are not the author'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Property deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};
