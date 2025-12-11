const mongoose = require('mongoose');
require('dotenv').config();
const connectDB = require('../config/database');
const FamilyRelationship = require('../models/FamilyRelationship');
const familyRelationshipData = require('../data/familyRelationshipData');

const seedFamilyRelationships = async () => {
  try {
    await connectDB();
    console.log('✅ Connected to MongoDB');
    
    // Clear existing data
    await FamilyRelationship.deleteMany({});
    console.log('🗑️  Cleared existing family relationships data');
    
    // Insert seed data
    const relationships = await FamilyRelationship.insertMany(familyRelationshipData);
    console.log(`✅ Seeded ${relationships.length} family relationships successfully!`);
    
    await mongoose.connection.close();
    console.log('\n✅ Database connection closed');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding family relationships:', error);
    if (error.code === 11000) {
      console.error('⚠️  Duplicate code detected:', error.keyValue);
    }
    await mongoose.connection.close();
    process.exit(1);
  }
};

if (require.main === module) {
  seedFamilyRelationships();
}

module.exports = seedFamilyRelationships;

