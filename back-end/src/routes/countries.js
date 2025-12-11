const express = require('express');
const router = express.Router();
const {
  getAllCountries,
  getCountryById,
  getCountryByCode,
  createCountry,
  updateCountry,
  deleteCountry
} = require('../controllers/countryController');

// Routes
router.get('/', getAllCountries);
router.get('/code/:code', getCountryByCode); // Tìm theo code: /api/countries/code/VN
router.get('/:id', getCountryById); // Tìm theo ID hoặc code: /api/countries/VN hoặc /api/countries/507f1f77bcf86cd799439011
router.post('/', createCountry);
router.put('/:id', updateCountry); // Update theo ID hoặc code
router.delete('/:id', deleteCountry); // Delete theo ID hoặc code

module.exports = router;

