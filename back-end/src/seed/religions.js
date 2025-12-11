const mongoose = require('mongoose');
require('dotenv').config();
const connectDB = require('../config/database');
const Religion = require('../models/Religion');
const religionData = require('../data/religionData');

const seedReligions = async () => {
  try {
    await connectDB();
    console.log('✅ Connected to MongoDB');
    
    // Clear existing data
    await Religion.deleteMany({});
    console.log('🗑️  Cleared existing religions data');
    
    // Insert seed data
    const religions = await Religion.insertMany(religionData);
    console.log(`✅ Seeded ${religions.length} religions successfully!`);
    
    await mongoose.connection.close();
    console.log('\n✅ Database connection closed');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding religions:', error);
    if (error.code === 11000) {
      console.error('⚠️  Duplicate code detected:', error.keyValue);
    }
    await mongoose.connection.close();
    process.exit(1);
  }
};

if (require.main === module) {
  seedReligions();
}

module.exports = seedReligions;
