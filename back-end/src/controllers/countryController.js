const Country = require('../models/Country');
const mongoose = require('mongoose');

// --- HELPER FUNCTIONS ---

// Hàm kiểm tra ObjectId hợp lệ
const isValidObjectId = (id) => {
  return mongoose.Types.ObjectId.isValid(id) && /^[0-9a-fA-F]{24}$/.test(id);
};

// Hàm tìm kiếm chung: Tự động phát hiện là ID hay Code
const findCountryByIdOrCode = async (param) => {
  let query;
  if (isValidObjectId(param)) {
    query = { _id: param };
  } else {
    query = { code: param.toUpperCase() };
  }
  return await Country.findOne(query);
};

// --- CONTROLLERS ---

// Get all countries (Giữ nguyên logic của bạn vì đã tốt)
const getAllCountries = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || '';
    const skip = (page - 1) * limit;

    let query = {};
    if (search) {
      query = {
        $or: [
          { name: { $regex: search, $options: 'i' } },
          { code: { $regex: search, $options: 'i' } }, // Search theo code
          { description: { $regex: search, $options: 'i' } }
        ]
      };
    }

    const total = await Country.countDocuments(query);
    const countries = await Country.find(query)
      .sort({ name: 1 }) // Sắp xếp theo tên A-Z
      .skip(skip)
      .limit(limit);

    const totalPages = Math.ceil(total / limit);

    res.json({
      success: true,
      data: countries,
      pagination: { // Gom nhóm pagination lại cho gọn response
        total,
        page,
        limit,
        totalPages,
        count: countries.length
      }
    });
  } catch (error) {
    next(error);
  }
};

// Get single country by ID or Code (Đã rút gọn)
const getCountryById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const country = await findCountryByIdOrCode(id);

    if (!country) {
      return res.status(404).json({
        success: false,
        error: 'Country not found',
        message: `No country found with ID or code: ${id}`
      });
    }

    res.json({ success: true, data: country });
  } catch (error) {
    next(error);
  }
};

// Create new country (Giữ nguyên)
const createCountry = async (req, res, next) => {
  try {
    const { name, code, description } = req.body;
    const country = await Country.create({ name, code, description });

    res.status(201).json({ success: true, data: country });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        error: 'Country code already exists'
      });
    }
    next(error);
  }
};

// Update country (Tối ưu logic check trùng)
const updateCountry = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, code, description } = req.body;

    // 1. Tìm country cần update
    const countryToUpdate = await findCountryByIdOrCode(id);

    if (!countryToUpdate) {
      return res.status(404).json({
        success: false,
        error: 'Country not found'
      });
    }

    // 2. Check trùng code: Chỉ check nếu code thay đổi và khác với code hiện tại
    if (code && code.toUpperCase() !== countryToUpdate.code) {
      const codeExists = await Country.findOne({
        code: code.toUpperCase(),
        _id: { $ne: countryToUpdate._id } // Loại trừ chính nó ra
      });

      if (codeExists) {
        return res.status(400).json({
          success: false,
          error: 'Country code already exists',
          message: `Code "${code.toUpperCase()}" is already in use`
        });
      }
    }

    // 3. Update
    const updatedCountry = await Country.findByIdAndUpdate(
      countryToUpdate._id,
      {
        name,
        code: code ? code.toUpperCase() : undefined,
        description
      },
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      message: 'Country updated successfully',
      data: updatedCountry
    });
  } catch (error) {
    if (error.code === 11000) { // Catch duplicate key nến lọt lưới
      return res.status(400).json({ success: false, message: 'Code already exists' });
    }
    next(error);
  }
};

// Delete country (Đã rút gọn)
const deleteCountry = async (req, res, next) => {
  try {
    const { id } = req.params;
    const country = await findCountryByIdOrCode(id);

    if (!country) {
      return res.status(404).json({
        success: false,
        error: 'Country not found'
      });
    }

    await Country.findByIdAndDelete(country._id);

    res.json({
      success: true,
      message: 'Country deleted successfully',
      data: country
    });
  } catch (error) {
    next(error);
  }
};

// Get country by code (Có thể giữ lại hoặc bỏ vì getCountryById đã cover rồi)
const getCountryByCode = async (req, res, next) => {
  // ... logic cũ của bạn ổn
  // Nhưng thực tế router.get('/:id') ở trên đã làm việc này rồi.
  // Bạn có thể giữ endpoint này nếu muốn explicit URL: /api/countries/code/VN
  try {
    const { code } = req.params;
    const country = await Country.findOne({ code: code.toUpperCase() });
    if (!country) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, data: country });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllCountries,
  getCountryById,
  getCountryByCode,
  createCountry,
  updateCountry,
  deleteCountry
};