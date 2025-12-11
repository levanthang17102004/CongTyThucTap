const mongoose = require('mongoose');

const ethnicsSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Ethnics name is required'],
    trim: true,
    unique: true
  },
  code: {
    type: String,
    trim: true,
    uppercase: true,
    unique: true,
    sparse: true // Cho phép null nhưng unique nếu có giá trị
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

module.exports = mongoose.model('Ethnics', ethnicsSchema);

