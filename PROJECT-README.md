# VandV Project - Complete Full Stack & DevOps Solution

This repository contains solutions for all three tasks: Backend API, React Frontend, and DevOps CI/CD.

## 📦 Project Structure

```
projectVandV/
├── .github/workflows/
│   └── ci-cd.yml                    # GitHub Actions CI/CD pipeline
├── models/
│   └── User.js                      # MongoDB User schema
├── routes/
│   └── auth.js                      # Authentication routes
├── react-users-app/                 # React frontend application
│   ├── src/
│   │   ├── Users.jsx               # Users directory component
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html                  # HTML with SEO meta tags
│   └── package.json
├── index.js                        # Express backend server
├── package.json                    # Backend dependencies
├── array-problem-solution.js       # Coding problem solution
├── vps-commands.md                 # VPS management commands
├── DEVOPS-TASK-README.md          # DevOps documentation
└── README.md                       # This file
```

## 🚀 Quick Start

### Backend API (Task 1)

```bash
# Install dependencies
npm install

# Create .env file with:
# MONGODB_URI=your_mongodb_connection_string
# JWT_SECRET=your_jwt_secret
# PORT=3000

# Start server
npm start
```

**API Endpoints:**
- `POST /api/register` - Register new user
- `POST /api/login` - Login and get JWT token

### React Frontend (Task 2)

```bash
cd react-users-app
npm install
npm run dev
```

Visit `http://localhost:5173` to see the Users Directory.

### DevOps CI/CD (Task 3)

See `.github/workflows/ci-cd.yml` for the complete pipeline and `vps-commands.md` for VPS management.

## 📋 Tasks Completed

### ✅ Task 1: Backend API with JWT Authentication
- Express.js server with MongoDB
- User registration with bcrypt password hashing
- Login with JWT token generation
- Environment variables for configuration
- Clean error handling and validation

### ✅ Task 2: React Component with API Integration
- Fetches data from JSONPlaceholder API
- Responsive Tailwind CSS table
- SEO meta tags (title + description)
- localStorage caching (5-minute expiration)
- Professional UI with hover effects

### ✅ Task 3: DevOps CI/CD Pipeline
- GitHub Actions workflow
- Multi-stage pipeline: Build → Test → Deploy
- SSH deployment with PM2 restart
- Comprehensive VPS commands guide
- Production-ready configuration

## 🔧 Environment Variables

Create a `.env` file in the root directory:

```env
# MongoDB Connection
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/?appName=Cluster0

# JWT Secret (use secure random string)
JWT_SECRET=your_secure_jwt_secret_here

# Server Port
PORT=3000
```

## 📝 Additional Files

- **`array-problem-solution.js`** - Solution to array problem
- **`vps-commands.md`** - Complete VPS management guide
- **`DEVOPS-TASK-README.md`** - Detailed DevOps documentation

## 🛠️ Technologies Used

**Backend:**
- Node.js & Express
- MongoDB & Mongoose
- JWT & Bcrypt
- dotenv

**Frontend:**
- React 18
- Vite
- Tailwind CSS
- Fetch API

**DevOps:**
- GitHub Actions
- PM2
- Nginx
- UFW Firewall

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/SHIVADVAIT/VandVproject.git
cd VandVproject

# Install backend dependencies
npm install

# Install frontend dependencies
cd react-users-app
npm install
```

## 🚀 Running the Project

### Development Mode

**Backend:**
```bash
npm start
```

**Frontend:**
```bash
cd react-users-app
npm run dev
```

### Production Deployment

See `DEVOPS-TASK-README.md` for complete deployment instructions.

## 📚 Documentation

- [Backend API Documentation](./README.md)
- [React App Documentation](./react-users-app/README.md)
- [DevOps Documentation](./DEVOPS-TASK-README.md)
- [VPS Commands Reference](./vps-commands.md)

## 🔐 Security

- Passwords are hashed using bcrypt
- JWT tokens for authentication
- Environment variables for sensitive data
- `.env` file excluded from version control

## 👤 Author

**SHIVADVAIT**
- GitHub: [@SHIVADVAIT](https://github.com/SHIVADVAIT)
- Repository: [VandVproject](https://github.com/SHIVADVAIT/VandVproject)

## 📄 License

This project is open source and available for educational purposes.

---

**Note:** Remember to never commit your `.env` file to version control. Always use environment variables for sensitive data.
