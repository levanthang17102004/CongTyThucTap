# Hướng Dẫn Nhập Dữ Liệu vào MongoDB

Có nhiều cách để nhập dữ liệu vào MongoDB. Dưới đây là các cách phổ biến:

## 📋 Cách 1: Sử dụng Script Import (Đơn giản nhất)

### Bước 1: Chỉnh sửa dữ liệu
Mở file `src/data/countriesData.js` và thêm/sửa/xóa dữ liệu:

```javascript
const countriesData = [
  {
    name: 'Vietnam',
    code: 'VN',
    description: 'Mô tả về Việt Nam'
  },
  {
    name: 'Thailand',
    code: 'TH',
    description: 'Mô tả về Thái Lan'
  }
  // Thêm countries khác ở đây...
];
```

### Bước 2: Chạy script import
```bash
npm run import
```

**Kết quả:**
- Dữ liệu sẽ được thêm vào MongoDB
- Nếu code đã tồn tại sẽ báo lỗi (không ghi đè)

---

## 📋 Cách 2: Sử dụng API POST (Qua HTTP Request)

### Sử dụng cURL:
```bash
# Nhập 1 country
curl -X POST http://localhost:5000/api/countries \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Vietnam\",\"code\":\"VN\",\"description\":\"Mô tả về Việt Nam\"}"
```

### Sử dụng Postman:
1. Mở Postman
2. Chọn method: **POST**
3. URL: `http://localhost:5000/api/countries`
4. Headers: `Content-Type: application/json`
5. Body (raw JSON):
```json
{
  "name": "Vietnam",
  "code": "VN",
  "description": "Vietnam là quốc gia ở Đông Nam Á"
}
```
6. Click **Send**

### Sử dụng JavaScript/Fetch:
```javascript
fetch('http://localhost:5000/api/countries', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    name: 'Vietnam',
    code: 'VN',
    description: 'Mô tả về Việt Nam'
  })
})
.then(response => response.json())
.then(data => console.log(data));
```

---

## 📋 Cách 3: Nhập nhiều dữ liệu cùng lúc (Batch Import)

### Tạo file import nhiều:
Mở file `src/scripts/importBatch.js` (sẽ tạo) hoặc chỉnh sửa `src/scripts/importData.js`

### Sử dụng API (nếu có endpoint batch):
```javascript
// POST với mảng countries
fetch('http://localhost:5000/api/countries/batch', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify([
    { name: 'Country 1', code: 'C1', description: 'Desc 1' },
    { name: 'Country 2', code: 'C2', description: 'Desc 2' }
  ])
});
```

---

## 📋 Cách 4: Sử dụng MongoDB Compass (GUI)

1. Mở MongoDB Compass
2. Kết nối với: `mongodb+srv://levanthang17102004:a8x7fZZfwfcIql0n@cluster0.wlfbqws.mongodb.net/menuCountries`
3. Chọn database: `menuCountries`
4. Chọn collection: `countries`
5. Click **Insert Document**
6. Nhập dữ liệu:
```json
{
  "name": "Vietnam",
  "code": "VN",
  "description": "Mô tả"
}
```

---

## 📋 Cách 5: Sử dụng MongoDB Shell (mongo CLI)

```javascript
// Kết nối
mongosh "mongodb+srv://levanthang17102004:a8x7fZZfwfcIql0n@cluster0.wlfbqws.mongodb.net/menuCountries"

// Nhập 1 document
db.countries.insertOne({
  name: "Vietnam",
  code: "VN",
  description: "Mô tả về Việt Nam"
});

// Nhập nhiều documents
db.countries.insertMany([
  {
    name: "Thailand",
    code: "TH",
    description: "Mô tả về Thái Lan"
  },
  {
    name: "Singapore",
    code: "SG",
    description: "Mô tả về Singapore"
  }
]);
```

---

## 📋 Cách 6: Sử dụng Script Node.js trực tiếp

Tạo file `testImport.js`:

```javascript
const mongoose = require('mongoose');
require('dotenv').config();
const connectDB = require('./src/config/database');
const Country = require('./src/models/Country');

async function importData() {
  await connectDB();
  
  // Nhập 1 country
  const country = await Country.create({
    name: 'Vietnam',
    code: 'VN',
    description: 'Mô tả về Việt Nam'
  });
  
  console.log('Đã nhập:', country);
  await mongoose.connection.close();
}

importData();
```

Chạy: `node testImport.js`

---

## ✅ Kiểm tra dữ liệu đã nhập

### Qua API:
```bash
# Xem tất cả
curl http://localhost:5000/api/countries

# Xem 1 country theo ID
curl http://localhost:5000/api/countries/{id}
```

### Qua MongoDB Compass:
- Refresh collection `countries`
- Xem các documents đã được thêm

---

## ⚠️ Lưu ý:

1. **Code phải unique**: Không thể có 2 countries với cùng code
2. **Tất cả fields bắt buộc**: `name` và `code` là bắt buộc
3. **Code tự động uppercase**: Code sẽ được chuyển thành chữ hoa tự động
4. **Timestamps tự động**: `createdAt` và `updatedAt` tự động được thêm

---

## 🚀 Khuyến nghị:

- **Nhập nhanh nhiều dữ liệu**: Dùng `npm run import` hoặc `npm run seed`
- **Nhập từng dữ liệu qua UI**: Dùng API POST
- **Nhập thủ công/test**: Dùng MongoDB Compass
- **Nhập từ script khác**: Dùng MongoDB Shell hoặc Node.js script

