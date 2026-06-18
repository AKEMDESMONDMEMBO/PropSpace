const Property = require('../models/Property');

class PropertyRepository {
  async findAll(filters = {}) {
    const query = {};
    
    if (filters.city) {
      query['location.city'] = { $regex: filters.city, $options: 'i' };
    }
    
    if (filters.minPrice !== undefined) {
      query.price = { ...query.price, $gte: filters.minPrice };
    }
    
    if (filters.maxPrice !== undefined) {
      query.price = { ...query.price, $lte: filters.maxPrice };
    }
    
    if (filters.propertyType) {
      query.propertyType = filters.propertyType;
    }

    return await Property.find(query).populate('author', 'username email').sort({ createdAt: -1 });
  }

  async findById(id) {
    return await Property.findById(id).populate('author', 'username email');
  }

  async findByAuthor(authorId) {
    return await Property.find({ author: authorId }).sort({ createdAt: -1 });
  }

  async create(propertyData) {
    return await Property.create(propertyData);
  }

  async updateById(id, updateData, authorId) {
    return await Property.findOneAndUpdate(
      { _id: id, author: authorId },
      updateData,
      {
        new: true,
        runValidators: true
      }
    );
  }

  async deleteById(id, authorId) {
    return await Property.findOneAndDelete({ _id: id, author: authorId });
  }

  async findByIdAndAuthor(id, authorId) {
    return await Property.findOne({ _id: id, author: authorId });
  }
}

module.exports = new PropertyRepository();
