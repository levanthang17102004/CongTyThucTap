// Script test để nhập dữ liệu thủ công
const mongoose = require('mongoose');
require('dotenv').config();
const connectDB = require('../config/database');
const Country = require('../models/Country');

async function testImport() {
  try {
    // Kết nối database
    await connectDB();
    console.log('✅ Đã kết nối MongoDB');
    
    // Ví dụ 1: Nhập 1 country
    console.log('\n📝 Nhập 1 country...');
    const country1 = await Country.create({
      name: 'Vietnam',
      code: 'VN',
      description: 'Việt Nam là quốc gia ở Đông Nam Á'
    });
    console.log('✅ Đã nhập:', country1.name);
    
    // Ví dụ 2: Nhập nhiều countries cùng lúc
    console.log('\n📝 Nhập nhiều countries...');
    const countries = await Country.insertMany([
      {
        name: 'Thailand',
        code: 'TH',
        description: 'Thái Lan là quốc gia ở Đông Nam Á'
      },
      {
        name: 'Singapore',
        code: 'SG',
        description: 'Singapore là quốc đảo nhỏ ở Đông Nam Á'
      },
      {
        name: 'Malaysia',
        code: 'MY',
        description: 'Malaysia là quốc gia ở Đông Nam Á'
      }
    ]);
    console.log(`✅ Đã nhập ${countries.length} countries`);
    
    // Ví dụ 3: Kiểm tra dữ liệu đã nhập
    console.log('\n📊 Tổng số countries trong database:');
    const count = await Country.countDocuments();
    console.log(`   ${count} countries`);
    
    // Đóng kết nối
    await mongoose.connection.close();
    console.log('\n✅ Hoàn thành!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Lỗi:', error.message);
    if (error.code === 11000) {
      console.error('⚠️  Country code đã tồn tại!');
    }
    await mongoose.connection.close();
    process.exit(1);
  }
}

// Chạy script
testImport();

