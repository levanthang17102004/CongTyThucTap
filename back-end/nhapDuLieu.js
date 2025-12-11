/**
 * File đơn giản để nhập dữ liệu vào MongoDB
 * 
 * CÁCH SỬ DỤNG:
 * 1. Chỉnh sửa mảng data bên dưới với dữ liệu bạn muốn nhập
 * 2. Chạy lệnh: node nhapDuLieu.js
 */

const mongoose = require('mongoose');
require('dotenv').config();
const connectDB = require('./src/config/database');
const Country = require('./src/models/Country');

// ============================================
// CHỈNH SỬA DỮ LIỆU Ở ĐÂY:
// ============================================
const dataCanNhap = [
  {
    name: 'Vietnam',
    code: 'VN',
    description: 'Việt Nam là quốc gia ở Đông Nam Á'
  },
  {
    name: 'Thailand',
    code: 'TH',
    description: 'Thái Lan là quốc gia ở Đông Nam Á'
  },
  // Thêm dữ liệu khác ở đây...
];

// ============================================
// KHÔNG CẦN SỬA PHẦN DƯỚI
// ============================================

async function nhapDuLieu() {
  try {
    console.log('🔄 Đang kết nối MongoDB...');
    await connectDB();
    
    console.log(`📝 Đang nhập ${dataCanNhap.length} countries...`);
    
    // Nhập dữ liệu
    const ketQua = await Country.insertMany(dataCanNhap, { ordered: false });
    
    console.log(`✅ Đã nhập thành công ${ketQua.length} countries!`);
    
    // Hiển thị danh sách đã nhập
    console.log('\n📋 Danh sách đã nhập:');
    ketQua.forEach((country, index) => {
      console.log(`   ${index + 1}. ${country.name} (${country.code})`);
    });
    
    await mongoose.connection.close();
    console.log('\n✅ Hoàn thành!');
    process.exit(0);
  } catch (error) {
    if (error.code === 11000) {
      console.error('❌ Lỗi: Một số country code đã tồn tại!');
      console.error('   Code trùng:', error.keyValue?.code || 'unknown');
    } else if (error.writeErrors) {
      console.error('⚠️  Một số dữ liệu không thể nhập:');
      error.writeErrors.forEach(err => {
        if (err.code === 11000) {
          console.error(`   - Code "${err.op.code}" đã tồn tại`);
        } else {
          console.error(`   - Lỗi: ${err.errmsg}`);
        }
      });
      // Hiển thị những cái đã nhập thành công
      if (error.insertedDocs && error.insertedDocs.length > 0) {
        console.log(`\n✅ Đã nhập thành công ${error.insertedDocs.length} countries:`);
        error.insertedDocs.forEach((doc, index) => {
          console.log(`   ${index + 1}. ${doc.name} (${doc.code})`);
        });
      }
    } else {
      console.error('❌ Lỗi:', error.message);
    }
    
    await mongoose.connection.close();
    process.exit(1);
  }
}

// Chạy hàm nhập dữ liệu
nhapDuLieu();

