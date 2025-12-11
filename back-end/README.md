# CRUD Backend

Node.js backend server using Express.

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The server will run on `http://localhost:5000` by default.

### API Endpoints

- `GET /` - Welcome message
- `GET /api/health` - Health check

### Environment Variables

Create a `.env` file in the root directory:
```
PORT=5000
NODE_ENV=development
```

### Project Structure

```
back-end/
├── server.js          # Main server file
├── package.json       # Dependencies and scripts
├── .env              # Environment variables (create this)
└── README.md         # This file
```

