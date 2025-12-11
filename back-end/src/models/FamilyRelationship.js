const mongoose = require('mongoose');

const familyRelationshipSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Family relationship name is required'],
    trim: true,
    unique: true
  },
  code: {
    type: String,
    trim: true,
    uppercase: true,
    unique: true,
    sparse: true
  },
  description: {
    type: String,
    trim: true,
    default: ''
  }
}, {
  timestamps: true
});

// Note: name index is automatically created by unique: true

module.exports = mongoose.model('FamilyRelationship', familyRelationshipSchema);

