# 📚 API Documentation

Complete reference for all News Aggregator API endpoints.

## Base URL

```
http://localhost:5000/api
```

## Authentication

All protected endpoints require JWT token in Authorization header:

```
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## 🔐 Authentication Endpoints

### Register User
```
POST /auth/register
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (201):**
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### Login User
```
POST /auth/login
```

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### Get Current User
```
GET /auth/me
```

**Headers:** `Authorization: Bearer TOKEN`

**Response (200):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "avatar": "https://via.placeholder.com/150",
  "bio": "Tech enthusiast",
  "readingPreferences": {
    "averageReadingTime": 8,
    "preferredReadingTime": "morning",
    "articlesPerDay": 10
  },
  "createdAt": "2025-12-04T10:00:00Z",
  "updatedAt": "2025-12-04T10:00:00Z"
}
```

### Update Profile
```
PUT /auth/profile
```

**Headers:** `Authorization: Bearer TOKEN`

**Request Body:**
```json
{
  "name": "John Updated",
  "bio": "Updated bio",
  "avatar": "https://example.com/avatar.jpg"
}
```

**Response (200):**
```json
{
  "message": "Profile updated successfully",
  "user": { /* updated user object */ }
}
```

---

## ⚙️ Preferences Endpoints

### Get User Preferences
```
GET /preferences
```

**Headers:** `Authorization: Bearer TOKEN`

**Response (200):**
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "userId": "507f1f77bcf86cd799439011",
  "interests": ["Technology", "Business", "Science"],
  "followedTopics": ["AI", "Cloud Computing"],
  "blockedTopics": ["Celebrity Gossip"],
  "preferredSources": ["TechCrunch", "The Verge"],
  "blockedSources": [],
  "contentFilters": {
    "hideNegativeNews": false,
    "hidePolitics": false,
    "hideEntertainment": true,
    "hideSports": false,
    "hideOpinion": false
  },
  "notificationSettings": {
    "emailNotifications": true,
    "pushNotifications": true,
    "notificationFrequency": "daily"
  }
}
```

### Update Interests
```
PUT /preferences/interests
```

**Headers:** `Authorization: Bearer TOKEN`

**Request Body:**
```json
{
  "interests": ["Technology", "Business", "Health"]
}
```

**Response (200):**
```json
{
  "message": "Interests updated successfully",
  "preferences": { /* updated preferences */ }
}
```

### Follow Topic
```
POST /preferences/topics/follow
```

**Headers:** `Authorization: Bearer TOKEN`

**Request Body:**
```json
{
  "topic": "Artificial Intelligence"
}
```

**Response (200):**
```json
{
  "message": "Topic followed successfully",
  "preferences": { /* updated preferences */ }
}
```

### Unfollow Topic
```
POST /preferences/topics/unfollow
```

**Headers:** `Authorization: Bearer TOKEN`

**Request Body:**
```json
{
  "topic": "Artificial Intelligence"
}
```

**Response (200):**
```json
{
  "message": "Topic unfollowed successfully",
  "preferences": { /* updated preferences */ }
}
```

### Block Topic
```
POST /preferences/topics/block
```

**Headers:** `Authorization: Bearer TOKEN`

**Request Body:**
```json
{
  "topic": "Celebrity Gossip"
}
```

**Response (200):**
```json
{
  "message": "Topic blocked successfully",
  "preferences": { /* updated preferences */ }
}
```

### Update Content Filters
```
PUT /preferences/filters
```

**Headers:** `Authorization: Bearer TOKEN`

**Request Body:**
```json
{
  "contentFilters": {
    "hideNegativeNews": true,
    "hidePolitics": false,
    "hideEntertainment": false,
    "hideSports": true,
    "hideOpinion": false
  }
}
```

**Response (200):**
```json
{
  "message": "Content filters updated successfully",
  "preferences": { /* updated preferences */ }
}
```

---

## 📰 Articles Endpoints

### Get All Articles
```
GET /articles?page=1&limit=20&category=Technology&search=AI
```

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 20)
- `category` (optional): Filter by category
- `search` (optional): Search in title/description

**Response (200):**
```json
{
  "articles": [
    {
      "_id": "507f1f77bcf86cd799439013",
      "title": "AI Breakthrough",
      "description": "New AI model achieves human-level performance",
      "content": "Full article content...",
      "image": "https://example.com/image.jpg",
      "source": "TechCrunch",
      "category": "Technology",
      "tags": ["AI", "Machine Learning"],
      "sentiment": "positive",
      "author": "Sarah Chen",
      "readTime": 8,
      "trending": true,
      "engagementScore": 95,
      "publishedAt": "2025-12-04T10:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "pages": 8
  }
}
```

### Get Article by ID
```
GET /articles/:id
```

**Response (200):**
```json
{
  "_id": "507f1f77bcf86cd799439013",
  "title": "AI Breakthrough",
  "description": "New AI model achieves human-level performance",
  /* full article object */
}
```

### Get Articles by Category
```
GET /articles/category/Technology?page=1&limit=20
```

**Response (200):**
```json
{
  "articles": [ /* array of articles */ ],
  "pagination": { /* pagination info */ }
}
```

### Get Trending Articles
```
GET /articles/trending
```

**Response (200):**
```json
[
  { /* trending article 1 */ },
  { /* trending article 2 */ }
]
```

### Create Article (Admin)
```
POST /articles
```

**Headers:** `Authorization: Bearer TOKEN`

**Request Body:**
```json
{
  "title": "New Article",
  "description": "Article description",
  "content": "Full content",
  "image": "https://example.com/image.jpg",
  "source": "TechCrunch",
  "sourceUrl": "https://techcrunch.com/article",
  "category": "Technology",
  "tags": ["AI", "Tech"],
  "sentiment": "positive",
  "author": "John Doe",
  "readTime": 8
}
```

**Response (201):**
```json
{
  "message": "Article created successfully",
  "article": { /* created article */ }
}
```

---

## 🎯 Feed Endpoints

### Get Personalized Feed
```
GET /feed/personalized?limit=20
```

**Headers:** `Authorization: Bearer TOKEN`

**Query Parameters:**
- `limit` (optional): Number of articles (default: 20)

**Response (200):**
```json
{
  "message": "Personalized feed retrieved successfully",
  "articles": [ /* personalized articles */ ],
  "count": 20
}
```

### Get Recommended Articles
```
GET /feed/recommendations?limit=10
```

**Headers:** `Authorization: Bearer TOKEN`

**Query Parameters:**
- `limit` (optional): Number of recommendations (default: 10)

**Response (200):**
```json
{
  "message": "Recommended articles retrieved successfully",
  "articles": [ /* recommended articles */ ],
  "count": 10
}
```

### Get Suggested Topics
```
GET /feed/suggested-topics?limit=5
```

**Headers:** `Authorization: Bearer TOKEN`

**Query Parameters:**
- `limit` (optional): Number of suggestions (default: 5)

**Response (200):**
```json
{
  "message": "Suggested topics retrieved successfully",
  "topics": ["AI", "Cloud Computing", "Blockchain"],
  "count": 3
}
```

---

## 📊 Engagement Endpoints

### Log Engagement Event
```
POST /engagement/log
```

**Headers:** `Authorization: Bearer TOKEN`

**Request Body:**
```json
{
  "articleId": "507f1f77bcf86cd799439013",
  "eventType": "view",
  "timeSpent": 5,
  "scrollDepth": 75,
  "deviceType": "desktop"
}
```

**Event Types:** `view`, `click`, `like`, `bookmark`, `share`, `comment`

**Response (201):**
```json
{
  "message": "Engagement logged successfully",
  "engagement": {
    "_id": "507f1f77bcf86cd799439014",
    "userId": "507f1f77bcf86cd799439011",
    "articleId": "507f1f77bcf86cd799439013",
    "eventType": "view",
    "timeSpent": 5,
    "scrollDepth": 75,
    "deviceType": "desktop",
    "timestamp": "2025-12-04T10:00:00Z"
  }
}
```

### Get Engagement History
```
GET /engagement/history?page=1&limit=20&eventType=view
```

**Headers:** `Authorization: Bearer TOKEN`

**Query Parameters:**
- `page` (optional): Page number
- `limit` (optional): Items per page
- `eventType` (optional): Filter by event type

**Response (200):**
```json
{
  "history": [
    {
      "_id": "507f1f77bcf86cd799439014",
      "userId": "507f1f77bcf86cd799439011",
      "articleId": {
        "_id": "507f1f77bcf86cd799439013",
        "title": "AI Breakthrough",
        "category": "Technology"
      },
      "eventType": "view",
      "timeSpent": 5,
      "scrollDepth": 75,
      "deviceType": "desktop",
      "timestamp": "2025-12-04T10:00:00Z"
    }
  ],
  "pagination": { /* pagination info */ }
}
```

### Get Engagement Statistics
```
GET /engagement/stats
```

**Headers:** `Authorization: Bearer TOKEN`

**Response (200):**
```json
{
  "totalViews": 45,
  "totalClicks": 32,
  "totalLikes": 18,
  "totalBookmarks": 12,
  "totalShares": 8,
  "totalComments": 5,
  "averageTimeSpent": 7,
  "averageScrollDepth": 68,
  "deviceBreakdown": {
    "desktop": 30,
    "mobile": 12,
    "tablet": 3
  }
}
```

### Get Engagement by Date Range
```
GET /engagement/date-range?startDate=2025-12-01&endDate=2025-12-04
```

**Headers:** `Authorization: Bearer TOKEN`

**Query Parameters:**
- `startDate` (required): Start date (ISO format)
- `endDate` (required): End date (ISO format)

**Response (200):**
```json
{
  "engagement": [ /* engagement records */ ],
  "count": 25
}
```

---

## 🏷️ Topics Endpoints

### Get Tracked Topics
```
GET /topics
```

**Headers:** `Authorization: Bearer TOKEN`

**Response (200):**
```json
{
  "topics": [
    {
      "_id": "507f1f77bcf86cd799439015",
      "userId": "507f1f77bcf86cd799439011",
      "topic": "Artificial Intelligence",
      "category": "Technology",
      "articlesCount": 15,
      "engagementCount": 12,
      "lastArticleDate": "2025-12-04T10:00:00Z",
      "relevanceScore": 85,
      "isActive": true
    }
  ],
  "count": 5
}
```

### Get Top Topics
```
GET /topics/user/top?limit=10
```

**Headers:** `Authorization: Bearer TOKEN`

**Query Parameters:**
- `limit` (optional): Number of topics (default: 10)

**Response (200):**
```json
{
  "topics": [ /* top topics */ ],
  "count": 10
}
```

### Get Trending Topics
```
GET /topics/trending/all
```

**Response (200):**
```json
{
  "topics": [
    {
      "_id": "Artificial Intelligence",
      "totalEngagement": 450,
      "totalArticles": 120,
      "avgRelevance": 78
    }
  ],
  "count": 20
}
```

---

## 💬 Feedback Endpoints

### Submit Feedback
```
POST /feedback/submit
```

**Headers:** `Authorization: Bearer TOKEN`

**Request Body:**
```json
{
  "feedbackType": "survey",
  "rating": 5,
  "message": "Great app! Love the personalization.",
  "favoriteTopics": ["AI", "Tech"],
  "dislikedTopics": ["Celebrity"],
  "reasonForDislike": "irrelevant",
  "readingTime": 8,
  "articleId": "507f1f77bcf86cd799439013"
}
```

**Feedback Types:** `survey`, `article_feedback`, `feature_request`, `bug_report`

**Response (201):**
```json
{
  "message": "Feedback submitted successfully",
  "feedback": { /* feedback object */ }
}
```

### Get Feedback History
```
GET /feedback/history?page=1&limit=20&feedbackType=survey
```

**Headers:** `Authorization: Bearer TOKEN`

**Query Parameters:**
- `page` (optional): Page number
- `limit` (optional): Items per page
- `feedbackType` (optional): Filter by type

**Response (200):**
```json
{
  "feedback": [ /* feedback records */ ],
  "pagination": { /* pagination info */ }
}
```

### Get Feedback Analytics (Admin)
```
GET /feedback/analytics/all
```

**Response (200):**
```json
{
  "totalFeedback": 150,
  "avgRating": 4.2,
  "feedbackByType": [
    { "_id": "survey", "count": 80 },
    { "_id": "bug_report", "count": 30 }
  ],
  "reasonsForDislike": [
    { "_id": "irrelevant", "count": 25 },
    { "_id": "repetitive", "count": 15 }
  ],
  "topDislikedTopics": [
    { "_id": "Celebrity Gossip", "count": 45 }
  ],
  "topFavoriteTopics": [
    { "_id": "Technology", "count": 120 }
  ]
}
```

---

## 🏥 Health Check

### Server Health
```
GET /health
```

**Response (200):**
```json
{
  "status": "OK",
  "timestamp": "2025-12-04T10:00:00Z",
  "database": "Connected"
}
```

---

## ❌ Error Responses

### 400 Bad Request
```json
{
  "errors": [
    {
      "msg": "Valid email is required",
      "param": "email"
    }
  ]
}
```

### 401 Unauthorized
```json
{
  "message": "No token, authorization denied"
}
```

### 404 Not Found
```json
{
  "message": "Article not found"
}
```

### 500 Server Error
```json
{
  "message": "Server error",
  "error": { /* error details */ }
}
```

---

## 📈 Rate Limiting

Currently no rate limiting implemented. Recommended for production:
- 100 requests per minute per IP
- 1000 requests per hour per user

---

## 🔄 Pagination

All list endpoints support pagination:

```
GET /articles?page=2&limit=20
```

Response includes:
```json
{
  "pagination": {
    "page": 2,
    "limit": 20,
    "total": 150,
    "pages": 8
  }
}
```

---

## 🔐 Security

- All passwords are hashed with bcryptjs
- JWT tokens expire after 7 days
- CORS enabled for localhost:3000
- Input validation on all endpoints
- SQL injection protection via Mongoose

---

**Version**: 1.0.0  
**Last Updated**: December 2025
