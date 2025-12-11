# Hướng Dẫn Tìm Kiếm Country

## 🔍 Các cách tìm kiếm Country:

### 1. **Lấy tất cả countries:**
```
GET /api/countries
```

### 2. **Tìm theo ID (MongoDB ObjectId):**
```
GET /api/countries/507f1f77bcf86cd799439011
```
- ID phải là MongoDB ObjectId hợp lệ (24 ký tự hex)

### 3. **Tìm theo Code:**
Có 2 cách:

**Cách 1: Dùng endpoint riêng cho code**
```
GET /api/countries/code/VN
GET /api/countries/code/US
```

**Cách 2: Dùng endpoint chung (tự động nhận diện)**
```
GET /api/countries/VN
GET /api/countries/US
```
- Nếu không phải ObjectId, hệ thống sẽ tự động tìm theo code

---

## ⚠️ Lỗi "Country not found" - Các nguyên nhân:

### 1. **ID không tồn tại trong database:**
- Kiểm tra ID có đúng không
- Xem danh sách countries: `GET /api/countries` để lấy ID hợp lệ

### 2. **Code không tồn tại:**
- Code phải là chữ hoa (VN, US, not vn, us)
- Kiểm tra code có trong database không

### 3. **ID format không đúng:**
- MongoDB ObjectId phải có 24 ký tự hex
- Ví dụ đúng: `507f1f77bcf86cd799439011`
- Ví dụ sai: `123`, `abc`, `507f1f77bcf86cd79943901` (thiếu ký tự)

---

## ✅ Giải pháp khi gặp lỗi:

### Bước 1: Kiểm tra dữ liệu có trong database chưa
```bash
# Lấy tất cả countries
GET http://localhost:5000/api/countries
```

### Bước 2: Lấy ID hoặc Code từ kết quả
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",  // ← Dùng ID này
      "code": "VN",                       // ← Hoặc dùng code này
      "name": "Vietnam"
    }
  ]
}
```

### Bước 3: Sử dụng ID hoặc Code để tìm
```bash
# Dùng ID
GET /api/countries/507f1f77bcf86cd799439011

# Hoặc dùng Code
GET /api/countries/VN
# hoặc
GET /api/countries/code/VN
```

---

## 📝 Ví dụ sử dụng:

### Tìm bằng ID:
```bash
curl http://localhost:5000/api/countries/507f1f77bcf86cd799439011
```

### Tìm bằng Code:
```bash
curl http://localhost:5000/api/countries/VN
# hoặc
curl http://localhost:5000/api/countries/code/VN
```

### Update bằng Code:
```bash
curl -X PUT http://localhost:5000/api/countries/VN \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Vietnam Updated\",\"code\":\"VN\",\"description\":\"New description\"}"
```

### Delete bằng Code:
```bash
curl -X DELETE http://localhost:5000/api/countries/VN
```

---

## 💡 Tips:

1. **Luôn dùng Code nếu có thể** - Dễ nhớ hơn ID
2. **Code tự động chuyển thành chữ hoa** - `vn` = `VN`
3. **Nếu không chắc ID**, dùng `GET /api/countries` để xem danh sách
4. **Test với Postman/Thunder Client** để dễ debug hơn

