const Staff = require('../models/Staff');
const StaffFamilyRelationship = require('../models/StaffFamilyRelationship');
const mongoose = require('mongoose');

// Helper function để kiểm tra ObjectId hợp lệ
const isValidObjectId = (id) => {
  return id && 
         id.length === 24 && 
         /^[0-9a-fA-F]{24}$/.test(id) &&
         mongoose.Types.ObjectId.isValid(id);
};

// Get all staff với phân trang và tìm kiếm
const getAllStaff = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || '';
    const skip = (page - 1) * limit;

    // Build query với search
    let query = {};
    if (search) {
      query = {
        $or: [
          { lastName: { $regex: search, $options: 'i' } },
          { firstName: { $regex: search, $options: 'i' } },
          { displayName: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } },
          { phoneNumber: { $regex: search, $options: 'i' } },
          { idNumber: { $regex: search, $options: 'i' } }
        ]
      };
    }

    // Get total count
    const total = await Staff.countDocuments(query);
    
    // Get staff với pagination và populate references
    const staff = await Staff.find(query)
      .populate('nationality', 'name code')
      .populate('ethnics', 'name code')
      .populate('religion', 'name code')
      .populate('department', 'name code')
      .populate('familyRelationships')
      .sort({ lastName: 1, firstName: 1 })
      .skip(skip)
      .limit(limit);

    const totalPages = Math.ceil(total / limit);

    res.json({
      success: true,
      data: staff,
      total,
      page,
      limit,
      totalPages,
      count: staff.length
    });
  } catch (error) {
    next(error);
  }
};

// Get single staff by ID
const getStaffById = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid ID format',
        message: 'Please provide a valid MongoDB ObjectId'
      });
    }

    const staff = await Staff.findById(id)
      .populate('nationality')
      .populate('ethnics')
      .populate('religion')
      .populate('department')
      .populate('familyRelationships');
    
    if (!staff) {
      return res.status(404).json({
        success: false,
        error: 'Staff not found',
        message: `No staff found with ID: ${id}`
      });
    }
    
    res.json({
      success: true,
      data: staff
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        error: 'Invalid ID format',
        message: 'Please provide a valid MongoDB ObjectId'
      });
    }
    next(error);
  }
};

// Create new staff
const createStaff = async (req, res, next) => {
  try {
    const {
      lastName,
      firstName,
      displayName,
      gender,
      birthDate,
      birthPlace,
      permanentResidence,
      currentResidence,
      email,
      phoneNumber,
      idNumber,
      nationality,
      ethnics,
      religion,
      department,
      familyRelationships
    } = req.body;

    // Validate references nếu có
    if (nationality && !isValidObjectId(nationality)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid nationality ID'
      });
    }
    if (ethnics && !isValidObjectId(ethnics)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid ethnics ID'
      });
    }
    if (religion && !isValidObjectId(religion)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid religion ID'
      });
    }
    if (department && !isValidObjectId(department)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid department ID'
      });
    }

    // Tạo staff
    const staff = await Staff.create({
      lastName,
      firstName,
      displayName: displayName || '',
      gender: gender || '',
      birthDate: birthDate || null,
      birthPlace: birthPlace || '',
      permanentResidence: permanentResidence || '',
      currentResidence: currentResidence || '',
      email: email || '',
      phoneNumber: phoneNumber || '',
      idNumber: idNumber || '',
      nationality: nationality || null,
      ethnics: ethnics || null,
      religion: religion || null,
      department: department || null,
      familyRelationships: familyRelationships || []
    });

    // Populate references trước khi trả về
    await staff.populate([
      { path: 'nationality' },
      { path: 'ethnics' },
      { path: 'religion' },
      { path: 'department' },
      { path: 'familyRelationships' }
    ]);
    
    res.status(201).json({
      success: true,
      data: staff
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        error: 'Duplicate field',
        message: error.keyValue?.idNumber 
          ? `ID Number "${error.keyValue.idNumber}" is already in use`
          : 'Duplicate field value'
      });
    }
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: errors.join(', ')
      });
    }
    next(error);
  }
};

// Update staff
const updateStaff = async (req, res, next) => {
  try {
    const { id } = req.params;
    const {
      lastName,
      firstName,
      displayName,
      gender,
      birthDate,
      birthPlace,
      permanentResidence,
      currentResidence,
      email,
      phoneNumber,
      idNumber,
      nationality,
      ethnics,
      religion,
      department,
      familyRelationships
    } = req.body;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid ID format',
        message: 'Please provide a valid MongoDB ObjectId'
      });
    }

    const existingStaff = await Staff.findById(id);
    if (!existingStaff) {
      return res.status(404).json({
        success: false,
        error: 'Staff not found',
        message: `No staff found with ID: ${id}`
      });
    }

    // Validate references nếu có
    if (nationality !== undefined && nationality !== null && !isValidObjectId(nationality)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid nationality ID'
      });
    }
    if (ethnics !== undefined && ethnics !== null && !isValidObjectId(ethnics)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid ethnics ID'
      });
    }
    if (religion !== undefined && religion !== null && !isValidObjectId(religion)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid religion ID'
      });
    }
    if (department !== undefined && department !== null && !isValidObjectId(department)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid department ID'
      });
    }

    // Nếu đang thay đổi idNumber, kiểm tra trùng
    if (idNumber && idNumber !== existingStaff.idNumber) {
      const idExists = await Staff.findOne({ idNumber });
      if (idExists) {
        return res.status(400).json({
          success: false,
          error: 'ID Number already exists',
          message: `ID Number "${idNumber}" is already in use`
        });
      }
    }

    // Cập nhật dữ liệu
    const updateData = {};
    if (lastName !== undefined) updateData.lastName = lastName;
    if (firstName !== undefined) updateData.firstName = firstName;
    if (displayName !== undefined) updateData.displayName = displayName;
    if (gender !== undefined) updateData.gender = gender;
    if (birthDate !== undefined) updateData.birthDate = birthDate || null;
    if (birthPlace !== undefined) updateData.birthPlace = birthPlace;
    if (permanentResidence !== undefined) updateData.permanentResidence = permanentResidence;
    if (currentResidence !== undefined) updateData.currentResidence = currentResidence;
    if (email !== undefined) updateData.email = email;
    if (phoneNumber !== undefined) updateData.phoneNumber = phoneNumber;
    if (idNumber !== undefined) updateData.idNumber = idNumber;
    if (nationality !== undefined) updateData.nationality = nationality || null;
    if (ethnics !== undefined) updateData.ethnics = ethnics || null;
    if (religion !== undefined) updateData.religion = religion || null;
    if (department !== undefined) updateData.department = department || null;
    if (familyRelationships !== undefined) updateData.familyRelationships = familyRelationships || [];

    const staff = await Staff.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    ).populate([
      { path: 'nationality' },
      { path: 'ethnics' },
      { path: 'religion' },
      { path: 'department' },
      { path: 'familyRelationships' }
    ]);
    
    if (!staff) {
      return res.status(404).json({
        success: false,
        error: 'Staff not found',
        message: `No staff found with ID: ${id}`
      });
    }
    
    res.json({
      success: true,
      message: 'Staff updated successfully',
      data: staff
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        error: 'Duplicate field',
        message: error.keyValue?.idNumber 
          ? `ID Number "${error.keyValue.idNumber}" is already in use`
          : 'Duplicate field value'
      });
    }
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: errors.join(', ')
      });
    }
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        error: 'Invalid ID format',
        message: 'Please provide a valid MongoDB ObjectId'
      });
    }
    next(error);
  }
};

// Delete staff
const deleteStaff = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid ID format',
        message: 'Please provide a valid MongoDB ObjectId'
      });
    }

    const staff = await Staff.findById(id);
    if (!staff) {
      return res.status(404).json({
        success: false,
        error: 'Staff not found',
        message: `No staff found with ID: ${id}`
      });
    }

    // Xóa các family relationships liên quan
    if (staff.familyRelationships && staff.familyRelationships.length > 0) {
      await StaffFamilyRelationship.deleteMany({ _id: { $in: staff.familyRelationships } });
    }

    // Xóa staff
    await Staff.findByIdAndDelete(id);
    
    res.json({
      success: true,
      message: 'Staff deleted successfully',
      data: staff
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        error: 'Invalid ID format',
        message: 'Please provide a valid MongoDB ObjectId'
      });
    }
    next(error);
  }
};

module.exports = {
  getAllStaff,
  getStaffById,
  createStaff,
  updateStaff,
  deleteStaff
};

