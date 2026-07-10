# Enterprise Asset Tracker API

A robust, modern backend system for managing enterprise inventory, outlets, vendors, and accounts. Built with Node.js, Express, and MongoDB using ES Modules. This is my submission for my finals requirement.

## Features
- **Item & Catalog Management:** Track inventory items, units of measurement, and categories (divisions).
- **Vendor Tracking:** Manage suppliers, their contact info, and licensing.
- **Outlet Operations:** Track physical store locations and operational states.
- **Registry:** Monitor active stock amounts, costs, and availability states.
- **Role-Based Security:** Secure JWT authentication with specific access levels (Purchaser, Outlet-Supervisor, Sys-Admin).
- **Media Uploads:** Integrated file handling for item graphics and profile pictures.

## Tech Stack
- **Runtime:** Node.js (ES Modules)
- **Framework:** Express.js
- **Database:** MongoDB / Mongoose
- **Security:** JSON Web Tokens (JWT) & BcryptJS

## Getting Started

### 1. Clone the repository
\`\`\`bash
git clone https://github.com/YOUR_USERNAME/enterprise-asset-tracker.git
cd enterprise-asset-tracker
\`\`\`

### 2. Install Dependencies
\`\`\`bash
npm install
\`\`\`

### 3. Environment Variables
Create a \`.env\` file in the root directory and configure the following:
\`\`\`env
PORT=8080
DATABASE=mongodb://localhost:27017/asset_tracker
TOKEN=your_super_secret_jwt_key
\`\`\`

### 4. Run the Server
For development (with auto-restart):
\`\`\`bash
npm run dev
\`\`\`
For production:
\`\`\`bash
npm start
\`\`\`