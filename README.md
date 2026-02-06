# BlogApp

RESTful API backend for managing blog posts, comments, and likes built with Node.js, Express, and MongoDB.

## Tech Stack

- Node.js, Express.js, MongoDB, Mongoose, dotenv

## Prerequisites

- Node.js (v14+)
- MongoDB (local or Atlas)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```env
PORT=5000
DATABASE_URL=mongodb://127.0.0.1:27017/blogAppDatabase
```

3. Start server:
```bash
npm start
# or for development
npm run dev
```

## API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Homepage |
| POST | `/api/v1/posts/create` | Create post |
| GET | `/api/v1/posts` | Get all posts |
| POST | `/api/v1/comments/create` | Create comment |
| POST | `/api/v1/likes/like` | Like a post |
| POST | `/api/v1/likes/unlike` | Unlike a post |
| GET | `/api/v1/dummyroute` | Test route |

### Request Examples

**Create Post:**
```json
POST /api/v1/posts/create
{
  "title": "Post Title",
  "body": "Post content",
  "user": "username"
}
```

**Create Comment:**
```json
POST /api/v1/comments/create
{
  "post": "post_id",
  "user": "username",
  "body": "Comment text"
}
```

**Like Post:**
```json
POST /api/v1/likes/like
{
  "post": "post_id",
  "user": "username"
}
```

**Unlike Post:**
```json
POST /api/v1/likes/unlike
{
  "post": "post_id",
  "like": "like_id"
}
```

## Project Structure

```
BlogApp/
├── config/database.js
├── controllers/
│   ├── postcontroller.js
│   ├── commentController.js
│   └── likeController.js
├── models/
│   ├── postModel.js
│   ├── commentModel.js
│   └── likeModel.js
├── Routes/blog.js
├── index.js
└── .env
```
