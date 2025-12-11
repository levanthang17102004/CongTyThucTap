const mongoose = require('mongoose');

const staffFamilyRelationshipSchema = new mongoose.Schema({
  staff: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Staff',
    required: true
  },
  familyRelationship: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'FamilyRelationship',
    required: [true, 'Family relationship is required']
  },
  fullName: {
    type: String,
    required: [true, 'Full name is required'],
    trim: true
  },
  gender: {
    type: String,
    trim: true,
    enum: ['Male', 'Female', 'Other', ''],
    default: ''
  },
  birthDate: {
    type: Date,
    default: null
  },
  idNumber: {
    type: String,
    trim: true,
    default: ''
  },
  profession: {
    type: String,
    trim: true,
    default: ''
  },
  address: {
    type: String,
    trim: true,
    default: ''
  },
  description: {
    type: String,
    trim: true,
    default: ''
  }
}, {
  timestamps: true
});

// Index
staffFamilyRelationshipSchema.index({ staff: 1 });
staffFamilyRelationshipSchema.index({ familyRelationship: 1 });

module.exports = mongoose.model('StaffFamilyRelationship', staffFamilyRelationshipSchema);

