# ⚡ Quick Reference Guide

## 🚀 Quick Start (5 Minutes)

```bash
# 1. Install dependencies
npm install && cd client && npm install && cd ..

# 2. Configure environment
cp .env.example .env
# Edit .env with your MongoDB URI

# 3. Seed database
npm run seed

# 4. Start backend (Terminal 1)
npm run dev

# 5. Start frontend (Terminal 2)
cd client && npm start

# 6. Open browser
# http://localhost:3000
```

## 🔐 Test Credentials

```
john@example.com / password123
jane@example.com / password123
mike@example.com / password123
```

## 📍 Important URLs

| Service | URL | Purpose |
|---------|-----|---------|
| Frontend | http://localhost:3000 | React app |
| Backend API | http://localhost:5000/api | REST API |
| Health Check | http://localhost:5000/api/health | Server status |
| MongoDB | Local/Atlas | Database |

## 🔑 API Endpoints Quick List

### Auth
```
POST   /api/auth/register          Register user
POST   /api/auth/login             Login user
GET    /api/auth/me                Get current user
PUT    /api/auth/profile           Update profile
```

### Preferences
```
GET    /api/preferences            Get preferences
PUT    /api/preferences/interests  Update interests
POST   /api/preferences/topics/follow    Follow topic
POST   /api/preferences/topics/unfollow  Unfollow topic
POST   /api/preferences/topics/block     Block topic
PUT    /api/preferences/filters    Update filters
```

### Articles
```
GET    /api/articles               Get all articles
GET    /api/articles/:id           Get article
GET    /api/articles/category/:cat Get by category
POST   /api/articles               Create article
PUT    /api/articles/:id           Update article
DELETE /api/articles/:id           Delete article
```

### Feed
```
GET    /api/feed/personalized      Personalized feed
GET    /api/feed/recommendations   Recommended articles
GET    /api/feed/suggested-topics  Suggested topics
```

### Engagement
```
POST   /api/engagement/log         Log engagement
GET    /api/engagement/history     Get history
GET    /api/engagement/stats       Get statistics
```

### Topics
```
GET    /api/topics                 Get tracked topics
GET    /api/topics/user/top        Get top topics
GET    /api/topics/trending/all    Get trending
```

### Feedback
```
POST   /api/feedback/submit        Submit feedback
GET    /api/feedback/history       Get history
GET    /api/feedback/analytics/all Get analytics
```

## 🛠️ Common Commands

```bash
# Development
npm run dev                    # Start backend with nodemon
cd client && npm start         # Start frontend

# Production
npm start                      # Start backend
cd client && npm run build     # Build frontend

# Database
npm run seed                   # Seed sample data
mongo news-aggregator          # Connect to local MongoDB

# Cleanup
rm -rf node_modules            # Remove dependencies
npm cache clean --force        # Clear npm cache
```

## 📝 Environment Variables

```env
# MongoDB
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/news-aggregator

# Server
PORT=5000
NODE_ENV=development

# JWT
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d

# API
API_BASE_URL=http://localhost:5000/api
CLIENT_URL=http://localhost:3000
```

## 🎯 Page Routes

| Page | Route | Purpose |
|------|-------|---------|
| Login | /login | User authentication |
| Signup | /signup | Create account |
| Feed | /feed | Personalized news |
| Explore | /explore | Browse by category |
| Preferences | /preferences | Manage settings |
| Recommendations | /recommendations | Suggested articles |
| Topics | /topics | Topic tracking |
| Analytics | /analytics | Engagement stats |
| Feedback | /feedback | Submit feedback |

## 💾 Database Collections

```javascript
// Users
{
  name, email, password, avatar, bio,
  readingPreferences, createdAt, updatedAt
}

// Preferences
{
  userId, interests, followedTopics, blockedTopics,
  preferredSources, blockedSources, contentFilters,
  notificationSettings, createdAt, updatedAt
}

// Articles
{
  title, description, content, image, source,
  sourceUrl, category, tags, sentiment, publishedAt,
  author, readTime, trending, engagementScore, createdAt
}

// EngagementHistory
{
  userId, articleId, eventType, timeSpent,
  scrollDepth, deviceType, timestamp, createdAt
}

// TopicTracking
{
  userId, topic, category, articlesCount,
  engagementCount, lastArticleDate, relevanceScore,
  isActive, createdAt, updatedAt
}

// UserFeedback
{
  userId, feedbackType, rating, message,
  favoriteTopics, dislikedTopics, reasonForDislike,
  readingTime, articleId, createdAt
}
```

## 🔍 Troubleshooting Quick Fixes

| Issue | Fix |
|-------|-----|
| MongoDB connection failed | Check MONGODB_URI in .env |
| Port 5000 in use | Change PORT in .env or kill process |
| CORS error | Ensure backend runs on 5000 |
| Module not found | Run npm install |
| Frontend won't start | cd client && npm install |
| Can't login | Use test credentials from seed |

## 📊 Sample API Calls

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

### Get Personalized Feed
```bash
curl -X GET http://localhost:5000/api/feed/personalized \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Log Engagement
```bash
curl -X POST http://localhost:5000/api/engagement/log \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"articleId":"ID","eventType":"view","timeSpent":5}'
```

### Get Analytics
```bash
curl -X GET http://localhost:5000/api/engagement/stats \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## 🎨 UI Components

- **Navigation** - Top navbar with menu
- **Article Card** - Article preview with actions
- **Stat Card** - Analytics metric display
- **Chart** - Bar/Pie charts for data
- **Topic Tag** - Topic display with actions
- **Rating Stars** - 5-star rating selector
- **Filter Checkbox** - Content filter toggle
- **Input Field** - Text input with icon

## 📱 Responsive Breakpoints

```css
Desktop:  > 1024px (full layout)
Tablet:   768px - 1024px (2-column)
Mobile:   < 768px (1-column)
```

## 🔐 Authentication Flow

1. User enters email/password
2. Backend validates credentials
3. JWT token generated
4. Token stored in localStorage
5. Token sent in Authorization header
6. Backend verifies token
7. User authenticated

## 🎯 Personalization Algorithm

```
Score = (Interest × 0.4) + (Topic × 0.3) + (Source × 0.15) 
        + (Engagement × 0.25) + (Trending × 0.1) + (Recency × 0.05)
        - (Blocked × 0.2) - (Filters × variable)
```

## 📈 Engagement Metrics

- **Views** - Article opened
- **Clicks** - Article clicked
- **Likes** - Article liked
- **Bookmarks** - Article saved
- **Shares** - Article shared
- **Time Spent** - Reading duration
- **Scroll Depth** - How far scrolled

## 🚀 Performance Tips

- Use pagination for articles (limit: 20)
- Cache user preferences
- Lazy load images
- Debounce search
- Minimize API calls
- Use compression

## 📚 File Locations

| File | Location | Purpose |
|------|----------|---------|
| Models | /models | Database schemas |
| Routes | /routes | API endpoints |
| Pages | /client/src/pages | React pages |
| Components | /client/src/components | React components |
| Styles | /client/src/pages/*.css | CSS styling |
| Utils | /utils | Helper functions |
| Middleware | /middleware | Express middleware |

## 🎓 Learning Resources

- [Express.js Docs](https://expressjs.com/)
- [MongoDB Docs](https://docs.mongodb.com/)
- [React Docs](https://react.dev/)
- [Mongoose Docs](https://mongoosejs.com/)
- [JWT Guide](https://jwt.io/)

## 💡 Pro Tips

1. Use Postman for API testing
2. Check browser DevTools for errors
3. Monitor MongoDB Atlas dashboard
4. Use git for version control
5. Test with different user accounts
6. Check engagement metrics regularly
7. Use environment variables for secrets
8. Keep dependencies updated

---

**Last Updated**: December 2025

Need more help? Check README.md or SETUP_GUIDE.md
