# Hướng Dẫn Debug PUT Request

## ✅ Đã cải thiện PUT với:

1. **Validation input** - Kiểm tra có ít nhất 1 field
2. **Kiểm tra country tồn tại** trước khi update
3. **Kiểm tra duplicate code** khi thay đổi code
4. **Partial update** - Chỉ update các field được gửi
5. **Xử lý lỗi tốt hơn** với thông báo rõ ràng

---

## 📝 Cách sử dụng PUT:

### Update theo ID:
```bash
PUT /api/countries/507f1f77bcf86cd799439011
Content-Type: application/json

{
  "name": "Vietnam Updated",
  "code": "VN",
  "description": "Mô tả mới"
}
```

### Update theo Code:
```bash
PUT /api/countries/VN
Content-Type: application/json

{
  "name": "Vietnam Updated",
  "description": "Mô tả mới"
}
```

### Partial Update (chỉ update một số field):
```bash
PUT /api/countries/VN
Content-Type: application/json

{
  "description": "Chỉ update description"
}
```

---

## ⚠️ Các lỗi thường gặp:

### 1. **Country not found**
```json
{
  "success": false,
  "error": "Country not found",
  "message": "No country found with ID or code: XX"
}
```
**Giải pháp:** Kiểm tra ID/Code có đúng không

### 2. **Country code already exists**
```json
{
  "success": false,
  "error": "Country code already exists",
  "message": "Code \"XX\" is already in use"
}
```
**Giải pháp:** Code mới đã được sử dụng bởi country khác

### 3. **Validation error**
```json
{
  "success": false,
  "error": "Validation error",
  "message": "Country name is required"
}
```
**Giải pháp:** Kiểm tra dữ liệu gửi lên có đúng format không

### 4. **At least one field required**
```json
{
  "success": false,
  "error": "At least one field (name, code, description) is required for update"
}
```
**Giải pháp:** Gửi ít nhất 1 field để update

---

## 🧪 Test với cURL:

### Test 1: Update đầy đủ
```bash
curl -X PUT http://localhost:5000/api/countries/VN ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"Vietnam Updated\",\"code\":\"VN\",\"description\":\"Mô tả mới\"}"
```

### Test 2: Partial update
```bash
curl -X PUT http://localhost:5000/api/countries/VN ^
  -H "Content-Type: application/json" ^
  -d "{\"description\":\"Chỉ update description\"}"
```

### Test 3: Update code
```bash
curl -X PUT http://localhost:5000/api/countries/VN ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"Vietnam\",\"code\":\"VN2\",\"description\":\"Test\"}"
```

---

## 🔍 Nếu vẫn bị lỗi:

1. **Kiểm tra server đang chạy:**
   ```bash
   npm run dev
   ```

2. **Kiểm tra dữ liệu có trong database:**
   ```bash
   GET /api/countries
   ```

3. **Xem log lỗi chi tiết trong console server**

4. **Kiểm tra request body:**
   - Content-Type: `application/json`
   - Body phải là JSON hợp lệ
   - Ít nhất 1 field (name, code, hoặc description)

---

## 📋 Ví dụ Request hoàn chỉnh (Postman):

**Method:** `PUT`  
**URL:** `http://localhost:5000/api/countries/VN`  
**Headers:**
```
Content-Type: application/json
```
**Body (raw JSON):**
```json
{
  "name": "Vietnam",
  "code": "VN",
  "description": "Vietnam là quốc gia ở Đông Nam Á"
}
```

---

Nếu vẫn gặp lỗi, vui lòng cung cấp:
1. Lỗi cụ thể (error message)
2. Request bạn đang gửi (URL, method, body)
3. Response bạn nhận được

