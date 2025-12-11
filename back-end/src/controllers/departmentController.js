const Department = require('../models/Department');
const mongoose = require('mongoose');

// Helper function để kiểm tra ObjectId hợp lệ
const isValidObjectId = (id) => {
  return id && 
         id.length === 24 && 
         /^[0-9a-fA-F]{24}$/.test(id) &&
         mongoose.Types.ObjectId.isValid(id);
};

// Get all departments với phân trang và tìm kiếm
const getAllDepartments = async (req, res, next) => {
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
          { name: { $regex: search, $options: 'i' } },
          { code: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } },
          { func: { $regex: search, $options: 'i' } },
          { industryBlock: { $regex: search, $options: 'i' } }
        ]
      };
    }

    // Get total count
    const total = await Department.countDocuments(query);
    
    // Get departments với pagination và populate parent (full object)
    const departments = await Department.find(query)
      .populate('parent')
      .sort({ displayOrder: 1, name: 1 })
      .skip(skip)
      .limit(limit);

    const totalPages = Math.ceil(total / limit);

    res.json({
      success: true,
      data: departments,
      total,
      page,
      limit,
      totalPages,
      count: departments.length
    });
  } catch (error) {
    next(error);
  }
};

// Get single department by ID or Code
const getDepartmentById = async (req, res, next) => {
  try {
    const { id } = req.params;
    let department;

    // Kiểm tra nếu là MongoDB ObjectId hợp lệ
    if (isValidObjectId(id)) {
      department = await Department.findById(id).populate('parent');
    } else {
      // Nếu không phải ObjectId, thử tìm theo code
      department = await Department.findOne({ code: id.toUpperCase() }).populate('parent');
    }
    
    if (!department) {
      return res.status(404).json({
        success: false,
        error: 'Department not found',
        message: `No department found with ID or code: ${id}`
      });
    }
    
    res.json({
      success: true,
      data: department
    });
  } catch (error) {
    // Xử lý lỗi ObjectId không hợp lệ
    if (error.name === 'CastError') {
      try {
        const department = await Department.findOne({ code: req.params.id.toUpperCase() }).populate('parent');
        if (department) {
          return res.json({
            success: true,
            data: department
          });
        }
      } catch (e) {
        // Ignore
      }
      return res.status(400).json({
        success: false,
        error: 'Invalid ID format',
        message: 'Please provide a valid MongoDB ObjectId or department code'
      });
    }
    next(error);
  }
};

// Create new department
const createDepartment = async (req, res, next) => {
  try {
    const { 
      parent, 
      name, 
      code, 
      description, 
      func, 
      industryBlock, 
      foundedNumber, 
      foundedDate, 
      displayOrder 
    } = req.body;
    
    // Validate parent nếu có
    if (parent && !isValidObjectId(parent)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid parent ID',
        message: 'Parent must be a valid MongoDB ObjectId'
      });
    }

    // Kiểm tra parent có tồn tại không
    if (parent) {
      const parentExists = await Department.findById(parent);
      if (!parentExists) {
        return res.status(404).json({
          success: false,
          error: 'Parent department not found',
          message: `No department found with ID: ${parent}`
        });
      }
    }

    const department = await Department.create({
      parent: parent || null,
      name,
      code,
      description: description || '',
      func: func || '',
      industryBlock: industryBlock || '',
      foundedNumber: foundedNumber || '',
      foundedDate: foundedDate || null,
      displayOrder: displayOrder || ''
    });
    
    // Populate parent trước khi trả về (full object)
    await department.populate('parent');
    
    res.status(201).json({
      success: true,
      data: department
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        error: 'Department code already exists',
        message: `Code "${req.body.code?.toUpperCase()}" is already in use`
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

// Update department
const updateDepartment = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { 
      parent, 
      name, 
      code, 
      description, 
      func, 
      industryBlock, 
      foundedNumber, 
      foundedDate, 
      displayOrder 
    } = req.body;

    // Tìm department hiện tại
    let existingDepartment;
    if (isValidObjectId(id)) {
      existingDepartment = await Department.findById(id);
    } else {
      existingDepartment = await Department.findOne({ code: id.toUpperCase() });
    }

    if (!existingDepartment) {
      return res.status(404).json({
        success: false,
        error: 'Department not found',
        message: `No department found with ID or code: ${id}`
      });
    }

    // Validate parent nếu có
    if (parent !== undefined) {
      if (parent === null || parent === '') {
        // Cho phép set parent = null
      } else if (!isValidObjectId(parent)) {
        return res.status(400).json({
          success: false,
          error: 'Invalid parent ID',
          message: 'Parent must be a valid MongoDB ObjectId'
        });
      } else {
        // Kiểm tra parent có tồn tại không
        const parentExists = await Department.findById(parent);
        if (!parentExists) {
          return res.status(404).json({
            success: false,
            error: 'Parent department not found',
            message: `No department found with ID: ${parent}`
          });
        }
        // Kiểm tra không được set parent là chính nó
        if (parent === existingDepartment._id.toString()) {
          return res.status(400).json({
            success: false,
            error: 'Invalid parent',
            message: 'Department cannot be its own parent'
          });
        }
      }
    }

    // Nếu đang thay đổi code, kiểm tra code mới có bị trùng không
    if (code && code.toUpperCase() !== existingDepartment.code.toUpperCase()) {
      const codeExists = await Department.findOne({ code: code.toUpperCase() });
      if (codeExists) {
        return res.status(400).json({
          success: false,
          error: 'Department code already exists',
          message: `Code "${code.toUpperCase()}" is already in use`
        });
      }
    }

    // Cập nhật dữ liệu
    const updateData = {};
    if (parent !== undefined) updateData.parent = parent || null;
    if (name) updateData.name = name;
    if (code) updateData.code = code.toUpperCase();
    if (description !== undefined) updateData.description = description;
    if (func !== undefined) updateData.func = func;
    if (industryBlock !== undefined) updateData.industryBlock = industryBlock;
    if (foundedNumber !== undefined) updateData.foundedNumber = foundedNumber;
    if (foundedDate !== undefined) updateData.foundedDate = foundedDate || null;
    if (displayOrder !== undefined) updateData.displayOrder = displayOrder;

    let department;
    if (isValidObjectId(id)) {
      department = await Department.findByIdAndUpdate(
        id,
        updateData,
        { new: true, runValidators: true }
      ).populate('parent');
    } else {
      department = await Department.findOneAndUpdate(
        { code: id.toUpperCase() },
        updateData,
        { new: true, runValidators: true }
      ).populate('parent');
    }
    
    if (!department) {
      return res.status(404).json({
        success: false,
        error: 'Department not found',
        message: `No department found with ID or code: ${id}`
      });
    }
    
    res.json({
      success: true,
      message: 'Department updated successfully',
      data: department
    });
  } catch (error) {
    // Xử lý lỗi duplicate code
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        error: 'Department code already exists',
        message: error.keyValue?.code 
          ? `Code "${error.keyValue.code}" is already in use`
          : 'This department code is already in use'
      });
    }
    
    // Xử lý lỗi validation
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        message: errors.join(', ')
      });
    }
    
    // Xử lý lỗi CastError
    if (error.name === 'CastError') {
      try {
        const { 
          parent, 
          name, 
          code, 
          description, 
          func, 
          industryBlock, 
          foundedNumber, 
          foundedDate, 
          displayOrder 
        } = req.body;
        
        const updateData = {};
        if (parent !== undefined) updateData.parent = parent || null;
        if (name) updateData.name = name;
        if (code) updateData.code = code.toUpperCase();
        if (description !== undefined) updateData.description = description;
        if (func !== undefined) updateData.func = func;
        if (industryBlock !== undefined) updateData.industryBlock = industryBlock;
        if (foundedNumber !== undefined) updateData.foundedNumber = foundedNumber;
        if (foundedDate !== undefined) updateData.foundedDate = foundedDate || null;
        if (displayOrder !== undefined) updateData.displayOrder = displayOrder;

        const department = await Department.findOneAndUpdate(
          { code: req.params.id.toUpperCase() },
          updateData,
          { new: true, runValidators: true }
        ).populate('parent');
        
        if (department) {
          return res.json({
            success: true,
            message: 'Department updated successfully',
            data: department
          });
        }
      } catch (e) {
        // Ignore
      }
      return res.status(400).json({
        success: false,
        error: 'Invalid ID format',
        message: 'Please provide a valid MongoDB ObjectId or department code'
      });
    }
    
    next(error);
  }
};

// Delete department
const deleteDepartment = async (req, res, next) => {
  try {
    const { id } = req.params;
    let department;

    // Kiểm tra nếu là MongoDB ObjectId hợp lệ
    if (isValidObjectId(id)) {
      department = await Department.findById(id);
    } else {
      // Tìm theo code
      department = await Department.findOne({ code: id.toUpperCase() });
    }
    
    if (!department) {
      return res.status(404).json({
        success: false,
        error: 'Department not found',
        message: `No department found with ID or code: ${id}`
      });
    }

    // Kiểm tra xem có department nào đang dùng department này làm parent không
    const childrenCount = await Department.countDocuments({ parent: department._id });
    if (childrenCount > 0) {
      return res.status(400).json({
        success: false,
        error: 'Cannot delete department',
        message: `This department has ${childrenCount} child department(s). Please delete or reassign them first.`
      });
    }
    
    // Xóa department
    if (isValidObjectId(id)) {
      await Department.findByIdAndDelete(id);
    } else {
      await Department.findOneAndDelete({ code: id.toUpperCase() });
    }
    
    res.json({
      success: true,
      message: 'Department deleted successfully',
      data: department
    });
  } catch (error) {
    if (error.name === 'CastError') {
      try {
        const department = await Department.findOne({ code: req.params.id.toUpperCase() });
        if (department) {
          // Kiểm tra children
          const childrenCount = await Department.countDocuments({ parent: department._id });
          if (childrenCount > 0) {
            return res.status(400).json({
              success: false,
              error: 'Cannot delete department',
              message: `This department has ${childrenCount} child department(s). Please delete or reassign them first.`
            });
          }
          await Department.findOneAndDelete({ code: req.params.id.toUpperCase() });
          return res.json({
            success: true,
            message: 'Department deleted successfully',
            data: department
          });
        }
      } catch (e) {
        // Ignore
      }
      return res.status(400).json({
        success: false,
        error: 'Invalid ID format',
        message: 'Please provide a valid MongoDB ObjectId or department code'
      });
    }
    next(error);
  }
};

// Get department by code
const getDepartmentByCode = async (req, res, next) => {
  try {
    const { code } = req.params;
    const department = await Department.findOne({ code: code.toUpperCase() }).populate('parent');
    
    if (!department) {
      return res.status(404).json({
        success: false,
        error: 'Department not found',
        message: `No department found with code: ${code}`
      });
    }
    
    res.json({
      success: true,
      data: department
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllDepartments,
  getDepartmentById,
  getDepartmentByCode,
  createDepartment,
  updateDepartment,
  deleteDepartment
};

