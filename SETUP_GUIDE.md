# 🚀 Complete Setup Guide

## Prerequisites

Before starting, ensure you have:
- **Node.js** v14 or higher ([Download](https://nodejs.org/))
- **npm** v6 or higher (comes with Node.js)
- **MongoDB** (local or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))
- **Git** (optional, for version control)

## Step 1: Get MongoDB Connection String

### Option A: MongoDB Atlas (Cloud - Recommended)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster
4. Click "Connect" → "Connect your application"
5. Copy the connection string
6. Replace `<password>` with your password
7. Replace `myFirstDatabase` with `news-aggregator`

Example:
```
mongodb+srv://username:password@cluster.mongodb.net/news-aggregator?retryWrites=true&w=majority
```

### Option B: Local MongoDB

If you have MongoDB installed locally:
```
mongodb://localhost:27017/news-aggregator
```

## Step 2: Clone and Setup Project

```bash
# Navigate to your projects directory
cd news-aggregator-app

# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

## Step 3: Configure Environment Variables

```bash
# Copy example file
cp .env.example .env

# Edit .env file with your settings
# On Windows: notepad .env
# On Mac/Linux: nano .env
```

Edit `.env` with your MongoDB connection:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/news-aggregator
MONGODB_USER=your_username
MONGODB_PASSWORD=your_password
PORT=5000
NODE_ENV=development
JWT_SECRET=your_secret_key_change_this
JWT_EXPIRE=7d
```

## Step 4: Seed Sample Data (Optional)

Populate the database with sample articles and users:

```bash
npm run seed
```

This creates:
- 3 test users
- 8 sample articles
- Engagement history
- Topic tracking data

**Test Credentials:**
```
Email: john@example.com | Password: password123
Email: jane@example.com | Password: password123
Email: mike@example.com | Password: password123
```

## Step 5: Start the Application

### Terminal 1 - Backend Server

```bash
npm run dev
```

Expected output:
```
✅ MongoDB connected successfully
🚀 News Aggregator Server running on port 5000
📡 API Base URL: http://localhost:5000/api
🏥 Health Check: http://localhost:5000/api/health
```

### Terminal 2 - Frontend Server

```bash
cd client
npm start
```

Expected output:
```
Compiled successfully!
You can now view news-aggregator-client in the browser.
Local: http://localhost:3000
```

## Step 6: Access the Application

Open your browser and go to:
```
http://localhost:3000
```

## 🔍 Verify Setup

### Check Backend Health
```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "status": "OK",
  "timestamp": "2025-12-04T...",
  "database": "Connected"
}
```

### Test Login
1. Go to http://localhost:3000
2. Click "Login"
3. Use test credentials:
   - Email: john@example.com
   - Password: password123
4. Click "Login"

## 🛠️ Troubleshooting

### MongoDB Connection Failed

**Error**: `MongoDB connection error: connect ECONNREFUSED`

**Solutions**:
1. Check MongoDB is running
2. Verify connection string in .env
3. For MongoDB Atlas, whitelist your IP:
   - Go to Security → Network Access
   - Add your IP address
   - Or use 0.0.0.0/0 (less secure)

### Port Already in Use

**Error**: `Error: listen EADDRINUSE: address already in use :::5000`

**Solutions**:
```bash
# Find process using port 5000
lsof -i :5000

# Kill the process
kill -9 <PID>

# Or change port in .env
PORT=5001
```

### Module Not Found

**Error**: `Cannot find module 'express'`

**Solutions**:
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# For frontend
cd client
rm -rf node_modules package-lock.json
npm install
cd ..
```

### CORS Error in Browser

**Error**: `Access to XMLHttpRequest has been blocked by CORS policy`

**Solutions**:
1. Ensure backend is running on port 5000
2. Check API_BASE_URL in frontend matches backend URL
3. Verify CORS is enabled in server.js

### Frontend Won't Start

**Error**: `npm ERR! code ENOENT`

**Solutions**:
```bash
# Make sure you're in client directory
cd client

# Clear cache
npm cache clean --force

# Reinstall
npm install

# Start
npm start
```

## 📚 Project Structure

```
news-aggregator-app/
├── models/                 # MongoDB schemas
│   ├── User.js
│   ├── Preferences.js
│   ├── Article.js
│   ├── EngagementHistory.js
│   ├── TopicTracking.js
│   └── UserFeedback.js
├── routes/                 # API endpoints
│   ├── auth.js
│   ├── preferences.js
│   ├── articles.js
│   ├── feed.js
│   ├── engagement.js
│   ├── topics.js
│   └── feedback.js
├── middleware/             # Express middleware
│   └── auth.js
├── utils/                  # Utility functions
│   └── recommendationEngine.js
├── client/                 # React frontend
│   ├── src/
│   │   ├── pages/         # React pages
│   │   ├── components/    # React components
│   │   ├── App.js
│   │   └── index.js
│   └── public/
├── server.js              # Express server
├── seed.js                # Database seeding
├── package.json           # Backend dependencies
└── .env.example           # Environment template
```

## 🎯 Next Steps

1. **Explore the App**
   - Login with test credentials
   - Browse the personalized feed
   - Check out preferences
   - View analytics

2. **Customize**
   - Edit your interests
   - Follow/block topics
   - Set content filters
   - Submit feedback

3. **Create Content**
   - Add new articles via API
   - Create more test users
   - Generate engagement data

4. **Deploy**
   - Deploy backend to Heroku
   - Deploy frontend to Netlify
   - Configure production database

## 📖 Documentation Files

- **README.md** - Project overview
- **API_DOCUMENTATION.md** - Complete API reference
- **SETUP_GUIDE.md** - This file
- **QUICK_REFERENCE.md** - Common commands

## 🚀 Production Deployment

### Backend (Heroku)

```bash
# Install Heroku CLI
# Create Heroku account

# Login to Heroku
heroku login

# Create app
heroku create your-app-name

# Set environment variables
heroku config:set MONGODB_URI=your_production_uri
heroku config:set JWT_SECRET=your_production_secret

# Deploy
git push heroku main
```

### Frontend (Netlify)

```bash
# Build the frontend
cd client
npm run build

# Deploy build folder to Netlify
# Or use Netlify CLI:
npm install -g netlify-cli
netlify deploy --prod --dir=build
```

## 🔐 Security Checklist

- [ ] Change JWT_SECRET in production
- [ ] Use HTTPS in production
- [ ] Enable MongoDB authentication
- [ ] Whitelist IP addresses in MongoDB Atlas
- [ ] Use environment variables for secrets
- [ ] Enable CORS only for trusted domains
- [ ] Use strong passwords for test accounts
- [ ] Implement rate limiting
- [ ] Add input validation
- [ ] Enable HTTPS redirects

## 📞 Getting Help

If you encounter issues:

1. **Check the logs**
   - Backend: Terminal running `npm run dev`
   - Frontend: Browser console (F12)

2. **Review documentation**
   - README.md
   - API_DOCUMENTATION.md
   - QUICK_REFERENCE.md

3. **Common issues**
   - MongoDB connection
   - Port conflicts
   - Module not found
   - CORS errors

## ✅ Verification Checklist

- [ ] Node.js and npm installed
- [ ] MongoDB connection string ready
- [ ] .env file configured
- [ ] Dependencies installed
- [ ] Sample data seeded
- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] Can login with test credentials
- [ ] Personalized feed loads
- [ ] Analytics dashboard works

---

**Version**: 1.0.0  
**Last Updated**: December 2025

You're all set! Start building amazing personalized news experiences! 🎉
