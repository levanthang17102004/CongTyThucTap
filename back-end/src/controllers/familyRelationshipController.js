const FamilyRelationship = require('../models/FamilyRelationship');

const getAllFamilyRelationships = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 1000;
    const skip = (page - 1) * limit;

    const total = await FamilyRelationship.countDocuments({});
    const relationships = await FamilyRelationship.find({})
      .sort({ name: 1 })
      .skip(skip)
      .limit(limit);

    const totalPages = Math.ceil(total / limit);

    res.json({
      success: true,
      data: relationships,
      total,
      page,
      limit,
      totalPages
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllFamilyRelationships };

