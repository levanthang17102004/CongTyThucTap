// Dữ liệu mẫu cho Department
// Lưu ý: parent sẽ được set sau khi insert các department cha

const departmentsData = [
  // Các phòng ban cấp cao (không có parent)
  {
    name: 'Ban Giám Đốc',
    code: 'BGD',
    description: 'Ban giám đốc điều hành công ty',
    func: 'Quản lý và điều hành tổng thể',
    industryBlock: 'Quản lý',
    foundedNumber: '001',
    foundedDate: new Date('2020-01-15'),
    displayOrder: '1'
  },
  {
    name: 'Phòng Kỹ Thuật',
    code: 'PKT',
    description: 'Phòng kỹ thuật và phát triển sản phẩm',
    func: 'Phát triển và bảo trì hệ thống',
    industryBlock: 'Công nghệ thông tin',
    foundedNumber: '002',
    foundedDate: new Date('2020-02-01'),
    displayOrder: '2'
  },
  {
    name: 'Phòng Kinh Doanh',
    code: 'PKD',
    description: 'Phòng kinh doanh và bán hàng',
    func: 'Phát triển thị trường và bán hàng',
    industryBlock: 'Kinh doanh',
    foundedNumber: '003',
    foundedDate: new Date('2020-02-15'),
    displayOrder: '3'
  },
  {
    name: 'Phòng Nhân Sự',
    code: 'PNS',
    description: 'Phòng quản lý nhân sự',
    func: 'Tuyển dụng và quản lý nhân sự',
    industryBlock: 'Nhân sự',
    foundedNumber: '004',
    foundedDate: new Date('2020-03-01'),
    displayOrder: '4'
  },
  {
    name: 'Phòng Tài Chính Kế Toán',
    code: 'PTCKT',
    description: 'Phòng tài chính và kế toán',
    func: 'Quản lý tài chính và kế toán',
    industryBlock: 'Tài chính',
    foundedNumber: '005',
    foundedDate: new Date('2020-03-15'),
    displayOrder: '5'
  },
  {
    name: 'Phòng Marketing',
    code: 'PMKT',
    description: 'Phòng marketing và truyền thông',
    func: 'Marketing và quảng bá thương hiệu',
    industryBlock: 'Marketing',
    foundedNumber: '006',
    foundedDate: new Date('2020-04-01'),
    displayOrder: '6'
  }
];

module.exports = departmentsData;

