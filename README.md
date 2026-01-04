# 📰 Personalized News Aggregator App

A full-stack news aggregator application with AI-powered personalization, built using design thinking methodology. Delivers customized news content based on user interests, reading habits, and engagement history.

## ✨ Features

### Core Features
- **Personalized News Feed** - AI-powered recommendations based on user interests
- **User Preferences Management** - Customize interests, topics, sources, and content filters
- **Article Recommendations** - Smart suggestions based on reading history
- **Topic Tracking Dashboard** - Monitor your interests and trending topics
- **Engagement Analytics** - Track reading habits and engagement metrics
- **Content Filters** - Hide specific categories or sentiment types
- **User Feedback System** - Survey, article feedback, feature requests, bug reports

### Design Thinking Implementation
- **Empathize**: User feedback forms and analytics to understand preferences
- **Define**: Clear problem statements about generic news feeds
- **Ideate**: Personalized ranking, topic subscriptions, recommendations
- **Prototype**: Working prototype with all core features
- **Test**: Analytics dashboard showing engagement improvements

## 🏗️ Architecture

### Backend (Node.js + Express)
- RESTful API with 25+ endpoints
- MongoDB database with 6 collections
- JWT authentication
- Recommendation engine with scoring algorithm
- Engagement tracking system

### Frontend (React)
- 8 responsive pages
- Modern UI with Tailwind CSS
- Real-time engagement logging
- Interactive charts and analytics
- Mobile-first design

### Database (MongoDB)
- **Users**: User profiles and authentication
- **Preferences**: User interests and settings
- **Articles**: News articles with metadata
- **EngagementHistory**: User interactions tracking
- **TopicTracking**: User topic subscriptions
- **UserFeedback**: Surveys and feedback

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Navigate to project**
```bash
cd c:\Users\sama\CascadeProjects\news-aggregator-app
```

2. **Install backend dependencies**
```bash
npm install
```

3. **Install frontend dependencies**
```bash
cd client
npm install
cd ..
```

4. **Configure environment**
```bash
cp .env.example .env
# Edit .env with your MongoDB URI
```

5. **Seed database (optional)**
```bash
npm run seed
```

### Running the Application

**Terminal 1 - Backend**
```bash
npm run dev
```
Backend runs on `http://localhost:5000`

**Terminal 2 - Frontend**
```bash
cd client
npm start
```
Frontend runs on `http://localhost:3000`

## 🔐 Test Credentials

```
Email: john@example.com
Password: password123

Email: jane@example.com
Password: password123

Email: mike@example.com
Password: password123
```

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile

### Preferences
- `GET /api/preferences` - Get user preferences
- `PUT /api/preferences/interests` - Update interests
- `POST /api/preferences/topics/follow` - Follow topic
- `POST /api/preferences/topics/unfollow` - Unfollow topic
- `POST /api/preferences/topics/block` - Block topic
- `PUT /api/preferences/filters` - Update content filters

### Articles
- `GET /api/articles` - Get all articles
- `GET /api/articles/:id` - Get article details
- `GET /api/articles/category/:category` - Get articles by category
- `POST /api/articles` - Create article (admin)
- `PUT /api/articles/:id` - Update article (admin)
- `DELETE /api/articles/:id` - Delete article (admin)

### Feed & Recommendations
- `GET /api/feed/personalized` - Get personalized feed
- `GET /api/feed/recommendations` - Get recommended articles
- `GET /api/feed/suggested-topics` - Get suggested topics

### Engagement
- `POST /api/engagement/log` - Log engagement event
- `GET /api/engagement/history` - Get engagement history
- `GET /api/engagement/stats` - Get engagement statistics
- `GET /api/engagement/date-range` - Get engagement by date range

### Topics
- `GET /api/topics` - Get tracked topics
- `GET /api/topics/user/top` - Get top topics
- `GET /api/topics/trending/all` - Get trending topics

### Feedback
- `POST /api/feedback/submit` - Submit feedback
- `GET /api/feedback/history` - Get feedback history
- `GET /api/feedback/analytics/all` - Get feedback analytics (admin)

## 🎯 Personalization Algorithm

The recommendation engine scores articles using:

1. **Interest-based** (40%) - User's selected categories
2. **Topic-based** (30%) - Followed topics matching article tags
3. **Source preference** (15%) - Preferred news sources
4. **Blocked topics** (20%) - Penalty for blocked topics
5. **Content filters** (variable) - Hide negative/political/etc content
6. **Engagement history** (25%) - Likes, bookmarks, time spent
7. **Trending boost** (10%) - Trending articles
8. **Recency boost** (5%) - Recent articles

## 📊 Analytics Dashboard

Track your engagement with:
- Total views, clicks, likes, bookmarks
- Average reading time and scroll depth
- Click-through rate and engagement rate
- Device breakdown (desktop/mobile/tablet)
- Topic engagement trends
- Personalization impact metrics

## 🔧 Configuration

### MongoDB Connection
Edit `.env` file:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/news-aggregator
MONGODB_USER=your_username
MONGODB_PASSWORD=your_password
```

### JWT Configuration
```
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
```

### Server Configuration
```
PORT=5000
NODE_ENV=development
```

## 📁 Project Structure

```
news-aggregator-app/
├── models/
│   ├── User.js
│   ├── Preferences.js
│   ├── Article.js
│   ├── EngagementHistory.js
│   ├── TopicTracking.js
│   └── UserFeedback.js
├── routes/
│   ├── auth.js
│   ├── preferences.js
│   ├── articles.js
│   ├── feed.js
│   ├── engagement.js
│   ├── topics.js
│   └── feedback.js
├── middleware/
│   └── auth.js
├── utils/
│   └── recommendationEngine.js
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Signup.js
│   │   │   ├── Feed.js
│   │   │   ├── Explore.js
│   │   │   ├── Preferences.js
│   │   │   ├── Recommendations.js
│   │   │   ├── TopicTracking.js
│   │   │   ├── Analytics.js
│   │   │   └── Feedback.js
│   │   ├── components/
│   │   │   └── Navigation.js
│   │   ├── App.js
│   │   └── index.js
│   └── public/
├── server.js
├── seed.js
├── package.json
└── .env.example
```

## 🎨 UI/UX Features

- **Responsive Design** - Works on desktop, tablet, mobile
- **Dark Mode Ready** - CSS variables for easy theming
- **Accessibility** - WCAG compliant components
- **Performance** - Optimized images and lazy loading
- **Modern UI** - Clean, intuitive interface with Lucide icons

## 🧪 Testing

### Sample Data
Run the seed script to populate test data:
```bash
npm run seed
```

This creates:
- 3 test users
- 8 sample articles
- Engagement history
- Topic tracking data
- User feedback

## 🚀 Deployment

### Backend (Heroku)
```bash
heroku create your-app-name
git push heroku main
```

### Frontend (Netlify)
```bash
cd client
npm run build
# Deploy build folder to Netlify
```

## 📝 Design Thinking Documentation

### Empathize Phase
- User surveys in feedback system
- Analytics tracking user behavior
- Engagement metrics showing pain points

### Define Phase
- Problem: Generic news feeds don't match user interests
- Solution: Personalized ranking and filtering

### Ideate Phase
- Personalized feed algorithm
- Topic subscriptions
- Content filtering
- Recommendation engine

### Prototype Phase
- Working React frontend
- Full backend API
- Database schema
- Recommendation logic

### Test Phase
- Analytics dashboard
- Engagement metrics
- Before/after comparison
- User feedback collection

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MONGODB_URI in .env
- Verify network access in MongoDB Atlas

### Port Already in Use
- Change PORT in .env
- Or kill process: `lsof -ti:5000 | xargs kill -9`

### CORS Error
- Ensure backend runs on port 5000
- Check API_BASE_URL in frontend

### Module Not Found
- Run `npm install` in both root and client directories
- Clear node_modules and reinstall

## 📞 Support

For issues or questions:
1. Check the API_DOCUMENTATION.md
2. Review the SETUP_GUIDE.md
3. Check error logs in console

## 📄 License

MIT License - feel free to use this project

## 🎉 Highlights

✅ **Complete Full-Stack Application**
- 25+ API endpoints
- 6 MongoDB collections
- 8 React pages
- Recommendation engine

✅ **Design Thinking Methodology**
- Empathize with user feedback
- Define clear problems
- Ideate solutions
- Prototype working features
- Test with analytics

✅ **Production Ready**
- Error handling
- Input validation
- Security best practices
- Responsive design
- Performance optimized

---

**Version**: 1.0.0  
**Status**: ✅ Complete and Ready to Use  
**Last Updated**: December 2025
