const mongoose = require('mongoose');
require('dotenv').config();
const connectDB = require('../config/database');
const Ethnics = require('../models/Ethnics');
const ethnicsData = require('../data/ethnicsData');

const seedEthnics = async () => {
  try {
    await connectDB();
    console.log('✅ Connected to MongoDB');
    
    // Clear existing data
    await Ethnics.deleteMany({});
    console.log('🗑️  Cleared existing ethnics data');
    
    // Insert seed data
    const ethnics = await Ethnics.insertMany(ethnicsData);
    console.log(`✅ Seeded ${ethnics.length} ethnics successfully!`);
    
    await mongoose.connection.close();
    console.log('\n✅ Database connection closed');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding ethnics:', error);
    if (error.code === 11000) {
      console.error('⚠️  Duplicate code detected:', error.keyValue);
    }
    await mongoose.connection.close();
    process.exit(1);
  }
};

if (require.main === module) {
  seedEthnics();
}

module.exports = seedEthnics;
