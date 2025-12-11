const mongoose = require('mongoose');
require('dotenv').config();
const connectDB = require('../config/database');
const Country = require('../models/Country');
const countriesData = require('../data/countriesData');

const seedCountries = async () => {
  try {
    // Connect to database
    await connectDB();
    
    // Clear existing data
    await Country.deleteMany({});
    console.log('Cleared existing countries data');
    
    // Insert seed data
    const countries = await Country.insertMany(countriesData);
    console.log(`Seeded ${countries.length} countries successfully!`);
    
    // Close connection
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Error seeding countries:', error);
    process.exit(1);
  }
};

// Run seed if this file is executed directly
if (require.main === module) {
  seedCountries();
}

module.exports = seedCountries;

