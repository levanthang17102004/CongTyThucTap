// Dữ liệu mẫu cho Staff
// Lưu ý: Các reference (nationality, ethnics, religion, department) sẽ được set sau khi insert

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
    // nationality, ethnics, religion, department sẽ được set sau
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
  }
];

module.exports = staffData;

