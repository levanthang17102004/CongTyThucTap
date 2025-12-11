const mongoose = require('mongoose');

const departmentSchema = new mongoose.Schema({
  parent: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Department',
    default: null
  },
  name: {
    type: String,
    required: [true, 'Department name is required'],
    trim: true
  },
  code: {
    type: String,
    required: [true, 'Department code is required'],
    trim: true,
    uppercase: true,
    unique: true
  },
  description: {
    type: String,
    trim: true,
    default: ''
  },
  func: {
    type: String,
    trim: true,
    default: ''
  },
  industryBlock: {
    type: String,
    trim: true,
    default: ''
  },
  foundedNumber: {
    type: String,
    trim: true,
    default: ''
  },
  foundedDate: {
    type: Date,
    default: null
  },
  displayOrder: {
    type: String,
    trim: true,
    default: ''
  }
}, {
  timestamps: true
});

// Index để tối ưu tìm kiếm
// Note: code index is automatically created by unique: true
departmentSchema.index({ parent: 1 });
departmentSchema.index({ name: 1 });

module.exports = mongoose.model('Department', departmentSchema);

