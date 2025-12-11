// Script để import dữ liệu Department vào MongoDB
const mongoose = require('mongoose');
require('dotenv').config();
const connectDB = require('../config/database');
const Department = require('../models/Department');
const departmentsData = require('../data/departmentsData');

// Dữ liệu các phòng ban con
const childDepartmentsData = [
  {
    name: 'Team Backend',
    code: 'TBE',
    description: 'Team phát triển backend',
    func: 'Phát triển API và hệ thống backend',
    industryBlock: 'Công nghệ thông tin',
    foundedNumber: '007',
    foundedDate: new Date('2020-05-01'),
    displayOrder: '2.1',
    parentCode: 'PKT'
  },
  {
    name: 'Team Frontend',
    code: 'TFE',
    description: 'Team phát triển frontend',
    func: 'Phát triển giao diện người dùng',
    industryBlock: 'Công nghệ thông tin',
    foundedNumber: '008',
    foundedDate: new Date('2020-05-15'),
    displayOrder: '2.2',
    parentCode: 'PKT'
  },
  {
    name: 'Team DevOps',
    code: 'TDO',
    description: 'Team DevOps và Infrastructure',
    func: 'Quản lý hạ tầng và CI/CD',
    industryBlock: 'Công nghệ thông tin',
    foundedNumber: '009',
    foundedDate: new Date('2020-06-01'),
    displayOrder: '2.3',
    parentCode: 'PKT'
  },
  {
    name: 'Team Bán Hàng',
    code: 'TBH',
    description: 'Team bán hàng trực tiếp',
    func: 'Bán hàng và chăm sóc khách hàng',
    industryBlock: 'Kinh doanh',
    foundedNumber: '010',
    foundedDate: new Date('2020-06-15'),
    displayOrder: '3.1',
    parentCode: 'PKD'
  },
  {
    name: 'Team Phát Triển Thị Trường',
    code: 'TPTTT',
    description: 'Team phát triển thị trường mới',
    func: 'Mở rộng thị trường và tìm kiếm khách hàng mới',
    industryBlock: 'Kinh doanh',
    foundedNumber: '011',
    foundedDate: new Date('2020-07-01'),
    displayOrder: '3.2',
    parentCode: 'PKD'
  },
  {
    name: 'Team Tuyển Dụng',
    code: 'TTD',
    description: 'Team tuyển dụng nhân sự',
    func: 'Tuyển dụng và phỏng vấn ứng viên',
    industryBlock: 'Nhân sự',
    foundedNumber: '012',
    foundedDate: new Date('2020-07-15'),
    displayOrder: '4.1',
    parentCode: 'PNS'
  },
  {
    name: 'Team Đào Tạo',
    code: 'TDT',
    description: 'Team đào tạo và phát triển nhân viên',
    func: 'Đào tạo và phát triển kỹ năng nhân viên',
    industryBlock: 'Nhân sự',
    foundedNumber: '013',
    foundedDate: new Date('2020-08-01'),
    displayOrder: '4.2',
    parentCode: 'PNS'
  },
  {
    name: 'Team Kế Toán',
    code: 'TKT',
    description: 'Team kế toán và báo cáo tài chính',
    func: 'Kế toán và báo cáo tài chính',
    industryBlock: 'Tài chính',
    foundedNumber: '014',
    foundedDate: new Date('2020-08-15'),
    displayOrder: '5.1',
    parentCode: 'PTCKT'
  },
  {
    name: 'Team Tài Chính',
    code: 'TTC',
    description: 'Team quản lý tài chính',
    func: 'Quản lý dòng tiền và ngân sách',
    industryBlock: 'Tài chính',
    foundedNumber: '015',
    foundedDate: new Date('2020-09-01'),
    displayOrder: '5.2',
    parentCode: 'PTCKT'
  },
  {
    name: 'Team Nội Dung',
    code: 'TND',
    description: 'Team sáng tạo nội dung',
    func: 'Sáng tạo nội dung marketing',
    industryBlock: 'Marketing',
    foundedNumber: '016',
    foundedDate: new Date('2020-09-15'),
    displayOrder: '6.1',
    parentCode: 'PMKT'
  },
  {
    name: 'Team Digital Marketing',
    code: 'TDM',
    description: 'Team marketing số',
    func: 'Quảng cáo và marketing trên nền tảng số',
    industryBlock: 'Marketing',
    foundedNumber: '017',
    foundedDate: new Date('2020-10-01'),
    displayOrder: '6.2',
    parentCode: 'PMKT'
  }
];

const importDepartments = async () => {
  try {
    // Kết nối database
    await connectDB();
    console.log('✅ Connected to MongoDB');
    
    // Xóa dữ liệu cũ (optional - có thể comment nếu muốn giữ lại)
    // await Department.deleteMany({});
    // console.log('🗑️  Cleared existing departments data');
    
    // Insert parent departments first
    const parentDepartments = await Department.insertMany(departmentsData);
    console.log(`✅ Đã import thành công ${parentDepartments.length} phòng ban cha vào MongoDB!`);
    
    // Create a map of code to _id for parent lookup
    const parentMap = {};
    parentDepartments.forEach(dept => {
      parentMap[dept.code] = dept._id;
    });
    
    // Prepare child departments with parent IDs
    const childDepartmentsToInsert = childDepartmentsData.map(child => {
      const { parentCode, ...rest } = child;
      return {
        ...rest,
        parent: parentMap[parentCode]
      };
    });
    
    // Insert child departments
    const childDepartments = await Department.insertMany(childDepartmentsToInsert);
    console.log(`✅ Đã import thành công ${childDepartments.length} phòng ban con vào MongoDB!`);
    
    console.log(`\n🎉 Tổng cộng: ${parentDepartments.length + childDepartments.length} phòng ban đã được import!`);
    
    // Display summary
    console.log('\n📊 Tóm tắt:');
    parentDepartments.forEach(dept => {
      const children = childDepartments.filter(c => c.parent.toString() === dept._id.toString());
      console.log(`  - ${dept.name} (${dept.code}): ${children.length} phòng ban con`);
    });
    
    // Đóng kết nối
    await mongoose.connection.close();
    console.log('\n✅ Database connection closed');
    process.exit(0);
  } catch (error) {
    console.error('❌ Lỗi khi import dữ liệu:', error.message);
    if (error.code === 11000) {
      console.error('⚠️  Một số phòng ban đã tồn tại trong database (duplicate code)');
      console.error('   Code bị trùng:', error.keyValue);
    }
    await mongoose.connection.close();
    process.exit(1);
  }
};

// Chạy import nếu file được execute trực tiếp
if (require.main === module) {
  importDepartments();
}

module.exports = importDepartments;

