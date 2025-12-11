# Countries API Documentation

Base URL: `http://localhost:5000/api`

## Endpoints

### 1. GET /api/countries
Lấy tất cả countries

**Request:**
```
GET http://localhost:5000/api/countries
```

**Response:**
```json
{
  "success": true,
  "count": 10,
  "data": [
    {
      "_id": "...",
      "name": "Vietnam",
      "code": "VN",
      "description": "...",
      "createdAt": "...",
      "updatedAt": "..."
    }
  ]
}
```

---

### 2. GET /api/countries/:id
Lấy country theo ID

**Request:**
```
GET http://localhost:5000/api/countries/507f1f77bcf86cd799439011
```

**Response (Success):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Vietnam",
    "code": "VN",
    "description": "...",
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

**Response (Not Found):**
```json
{
  "success": false,
  "error": "Country not found"
}
```

---

### 3. POST /api/countries
Tạo country mới

**Request:**
```
POST http://localhost:5000/api/countries
Content-Type: application/json

{
  "name": "Vietnam",
  "code": "VN",
  "description": "Vietnam is a country in Southeast Asia"
}
```

**Response (Success):**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "Vietnam",
    "code": "VN",
    "description": "Vietnam is a country in Southeast Asia",
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

**Response (Error - Duplicate Code):**
```json
{
  "success": false,
  "error": "Country code already exists"
}
```

---

### 4. PUT /api/countries/:id
Cập nhật country

**Request:**
```
PUT http://localhost:5000/api/countries/507f1f77bcf86cd799439011
Content-Type: application/json

{
  "name": "Vietnam Updated",
  "code": "VN",
  "description": "Updated description"
}
```

**Response (Success):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Vietnam Updated",
    "code": "VN",
    "description": "Updated description",
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

**Response (Not Found):**
```json
{
  "success": false,
  "error": "Country not found"
}
```

---

### 5. DELETE /api/countries/:id
Xóa country

**Request:**
```
DELETE http://localhost:5000/api/countries/507f1f77bcf86cd799439011
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Country deleted successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Vietnam",
    "code": "VN",
    "description": "...",
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

**Response (Not Found):**
```json
{
  "success": false,
  "error": "Country not found"
}
```

---

## Data Model

### Country Schema
```javascript
{
  name: String (required),
  code: String (required, unique, uppercase),
  description: String (optional),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

---

## Error Handling

All endpoints use consistent error handling:
- **404**: Resource not found
- **400**: Bad request (validation errors, duplicate entries)
- **500**: Internal server error

Error response format:
```json
{
  "success": false,
  "error": "Error message"
}
```

