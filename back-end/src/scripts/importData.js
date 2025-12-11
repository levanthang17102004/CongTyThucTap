// Script để import dữ liệu vào MongoDB
const mongoose = require('mongoose');
require('dotenv').config();
const connectDB = require('../config/database');
const Country = require('../models/Country');
const countriesData = require('../data/countriesData');

const importData = async () => {
  try {
    // Kết nối database
    await connectDB();
    console.log('Connected to MongoDB');
    
    // Xóa dữ liệu cũ (optional - có thể comment nếu muốn giữ lại)
    // await Country.deleteMany({});
    // console.log('Cleared existing countries data');
    
    // Import dữ liệu mới
    const countries = await Country.insertMany(countriesData);
    console.log(`✅ Đã import thành công ${countries.length} countries vào MongoDB!`);
    
    // Đóng kết nối
    await mongoose.connection.close();
    console.log('Database connection closed');
    process.exit(0);
  } catch (error) {
    console.error('❌ Lỗi khi import dữ liệu:', error.message);
    if (error.code === 11000) {
      console.error('⚠️  Một số countries đã tồn tại trong database (duplicate code)');
    }
    await mongoose.connection.close();
    process.exit(1);
  }
};

// Chạy import nếu file được execute trực tiếp
if (require.main === module) {
  importData();
}

module.exports = importData;

