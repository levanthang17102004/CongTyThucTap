const express = require('express');
const router = express.Router();
const { getAllFamilyRelationships } = require('../controllers/familyRelationshipController');

router.get('/', getAllFamilyRelationships);

module.exports = router;

