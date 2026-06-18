const express = require('express');
const router = express.Router();
const {
  getAllProperties,
  getPropertyById,
  getMyProperties,
  createProperty,
  updateProperty,
  deleteProperty
} = require('../controllers/propertyController');
const { protect } = require('../middleware/auth');
const { validate, propertyValidation } = require('../middleware/validator');
const upload = require('../middleware/upload');

// Public routes
router.get('/', getAllProperties);
router.get('/:id', getPropertyById);

// Protected routes
router.get('/my/listings', protect, getMyProperties);
router.post('/', protect, upload.array('images', 5), createProperty);
router.put('/:id', protect, upload.array('images', 5), updateProperty);
router.delete('/:id', protect, deleteProperty);

module.exports = router;
