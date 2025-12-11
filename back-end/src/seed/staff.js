const mongoose = require('mongoose');
require('dotenv').config();
const connectDB = require('../config/database');
const Staff = require('../models/Staff');
const Country = require('../models/Country');
const Department = require('../models/Department');
const Ethnics = require('../models/Ethnics');
const Religion = require('../models/Religion');

const seedStaff = async () => {
  try {
    await connectDB();
    console.log('✅ Connected to MongoDB');
    
    // Clear existing data
    await Staff.deleteMany({});
    console.log('🗑️  Cleared existing staff data');
    
    // Lấy dữ liệu tham chiếu
    const vietnam = await Country.findOne({ code: 'VN' });
    const kinh = await Ethnics.findOne({ code: 'KINH' });
    const buddhism = await Religion.findOne({ code: 'BUDDHISM' });
    const pkt = await Department.findOne({ code: 'PKT' });
    const pkd = await Department.findOne({ code: 'PKD' });
    const pns = await Department.findOne({ code: 'PNS' });
    
    if (!vietnam || !kinh || !buddhism) {
      console.log('⚠️  Warning: Some reference data not found. Please seed Countries, Ethnics, and Religions first.');
    }
    
    const staffData = [
      {
        lastName: 'Nguyễn',
        firstName: 'Văn A',
        displayName: 'Nguyễn Văn A',
        gender: 'Male',
        birthDate: new Date('1990-05-15'),
        birthPlace: 'Hà Nội',
        permanentResidence: '123 Đường ABC, Quận 1, Hà Nội',
        currentResidence: '123 Đường ABC, Quận 1, Hà Nội',
        email: 'nguyenvana@example.com',
        phoneNumber: '0912345678',
        idNumber: '001234567890',
        nationality: vietnam?._id || null,
        ethnics: kinh?._id || null,
        religion: buddhism?._id || null,
        department: pkt?._id || null,
        familyRelationships: []
      },
      {
        lastName: 'Trần',
        firstName: 'Thị B',
        displayName: 'Trần Thị B',
        gender: 'Female',
        birthDate: new Date('1992-08-20'),
        birthPlace: 'Hồ Chí Minh',
        permanentResidence: '456 Đường XYZ, Quận 3, TP.HCM',
        currentResidence: '456 Đường XYZ, Quận 3, TP.HCM',
        email: 'tranthib@example.com',
        phoneNumber: '0987654321',
        idNumber: '001234567891',
        nationality: vietnam?._id || null,
        ethnics: kinh?._id || null,
        religion: buddhism?._id || null,
        department: pkd?._id || null,
        familyRelationships: []
      },
      {
        lastName: 'Lê',
        firstName: 'Văn C',
        displayName: 'Lê Văn C',
        gender: 'Male',
        birthDate: new Date('1988-12-10'),
        birthPlace: 'Đà Nẵng',
        permanentResidence: '789 Đường DEF, Quận Hải Châu, Đà Nẵng',
        currentResidence: '789 Đường DEF, Quận Hải Châu, Đà Nẵng',
        email: 'levanc@example.com',
        phoneNumber: '0901234567',
        idNumber: '001234567892',
        nationality: vietnam?._id || null,
        ethnics: kinh?._id || null,
        religion: buddhism?._id || null,
        department: pns?._id || null,
        familyRelationships: []
      },
      {
        lastName: 'Phạm',
        firstName: 'Thị D',
        displayName: 'Phạm Thị D',
        gender: 'Female',
        birthDate: new Date('1995-03-25'),
        birthPlace: 'Hải Phòng',
        permanentResidence: '321 Đường GHI, Quận Ngô Quyền, Hải Phòng',
        currentResidence: '321 Đường GHI, Quận Ngô Quyền, Hải Phòng',
        email: 'phamthid@example.com',
        phoneNumber: '0923456789',
        idNumber: '001234567893',
        nationality: vietnam?._id || null,
        ethnics: kinh?._id || null,
        religion: buddhism?._id || null,
        department: pkt?._id || null,
        familyRelationships: []
      },
      {
        lastName: 'Hoàng',
        firstName: 'Văn E',
        displayName: 'Hoàng Văn E',
        gender: 'Male',
        birthDate: new Date('1991-07-18'),
        birthPlace: 'Cần Thơ',
        permanentResidence: '654 Đường JKL, Quận Ninh Kiều, Cần Thơ',
        currentResidence: '654 Đường JKL, Quận Ninh Kiều, Cần Thơ',
        email: 'hoangvane@example.com',
        phoneNumber: '0934567890',
        idNumber: '001234567894',
        nationality: vietnam?._id || null,
        ethnics: kinh?._id || null,
        religion: buddhism?._id || null,
        department: pkd?._id || null,
        familyRelationships: []
      }
    ];
    
    const staff = await Staff.insertMany(staffData);
    console.log(`✅ Seeded ${staff.length} staff successfully!`);
    
    await mongoose.connection.close();
    console.log('\n✅ Database connection closed');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding staff:', error);
    if (error.code === 11000) {
      console.error('⚠️  Duplicate ID Number detected:', error.keyValue);
    }
    await mongoose.connection.close();
    process.exit(1);
  }
};

if (require.main === module) {
  seedStaff();
}

module.exports = seedStaff;
