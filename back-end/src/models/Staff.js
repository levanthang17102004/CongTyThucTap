const mongoose = require('mongoose');

const staffSchema = new mongoose.Schema({
  lastName: {
    type: String,
    required: [true, 'Last name is required'],
    trim: true
  },
  firstName: {
    type: String,
    required: [true, 'First name is required'],
    trim: true
  },
  displayName: {
    type: String,
    trim: true,
    default: ''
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
  birthPlace: {
    type: String,
    trim: true,
    default: ''
  },
  permanentResidence: {
    type: String,
    trim: true,
    default: ''
  },
  currentResidence: {
    type: String,
    trim: true,
    default: ''
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
    default: '',
    validate: {
      validator: function(v) {
        if (!v || v === '') return true; // Cho phép rỗng
        return /^\S+@\S+\.\S+$/.test(v);
      },
      message: 'Please provide a valid email address'
    }
  },
  phoneNumber: {
    type: String,
    trim: true,
    default: ''
  },
  idNumber: {
    type: String,
    trim: true,
    default: '',
    unique: true,
    sparse: true // Cho phép null nhưng unique nếu có giá trị
  },
  nationality: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Country',
    default: null
  },
  ethnics: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Ethnics',
    default: null
  },
  religion: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Religion',
    default: null
  },
  department: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Department',
    default: null
  },
  familyRelationships: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'StaffFamilyRelationship'
  }]
}, {
  timestamps: true
});

// Index để tối ưu tìm kiếm
// Note: idNumber index is automatically created by unique: true
staffSchema.index({ lastName: 1, firstName: 1 });
staffSchema.index({ displayName: 1 });
staffSchema.index({ email: 1 });
staffSchema.index({ phoneNumber: 1 });
staffSchema.index({ nationality: 1 });
staffSchema.index({ department: 1 });

// Virtual để tự động tạo displayName nếu chưa có
staffSchema.virtual('fullName').get(function() {
  if (this.displayName) {
    return this.displayName;
  }
  return `${this.lastName} ${this.firstName}`.trim();
});

// Pre-save middleware để tự động tạo displayName
staffSchema.pre('save', function(next) {
  if (!this.displayName && this.lastName && this.firstName) {
    this.displayName = `${this.lastName} ${this.firstName}`.trim();
  }
  next();
});

module.exports = mongoose.model('Staff', staffSchema);

