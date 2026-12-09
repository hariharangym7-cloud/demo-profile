# Hari Haran P — Full-Stack Portfolio Deployment Guide

## 1. Local Setup & Running
1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment variables by copying `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   - Set `MONGODB_URI` to your MongoDB Atlas or local MongoDB connection string (`mongodb://127.0.0.1:27017/hariharan_portfolio`).
   - If `MONGODB_URI` is omitted during local testing, the backend automatically uses persistent local JSON storage (`data/portfolio-db.json`).
3. Seed MongoDB (optional, auto-seeds on first boot when empty):
   ```bash
   npm run seed
   ```
4. Start the unified full-stack server (Express API + Vite frontend on port `3000`):
   ```bash
   npm run dev
   ```

## 2. Testing REST API Endpoints
- **Health check:**
  ```bash
  curl http://localhost:3000/api/health
  ```
- **List projects:**
  ```bash
  curl http://localhost:3000/api/projects
  ```
- **Create a project:**
  ```bash
  curl -X POST http://localhost:3000/api/projects \
    -H "Content-Type: application/json" \
    -d '{"title":"Sample API","category":"Future Plans","description":"Planned REST service with Express and MongoDB.","techStack":["Express","MongoDB"]}'
  ```
- **Delete a project:**
  ```bash
  curl -X DELETE http://localhost:3000/api/projects/<PROJECT_ID>
  ```
- **Submit contact form:**
  ```bash
  curl -X POST http://localhost:3000/api/contact \
    -H "Content-Type: application/json" \
    -d '{"name":"Recruiter","email":"recruiter@example.com","message":"Interested in discussing a Full Stack role."}'
  ```

## 3. Deploying to Render (Full-Stack Single Service — Recommended)
1. Push the repository to GitHub.
2. Create a new **Web Service** on [Render](https://render.com).
3. Configure:
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
   - **Environment Variables:**
     - `NODE_ENV=production`
     - `MONGODB_URI=<your MongoDB Atlas URI>`

## 4. Deploying Frontend on Vercel / Netlify + Backend on Render
- Deploy the Express backend on Render (`npm start`) and set `MONGODB_URI`.
- For Vercel / Netlify frontend hosting, configure a rewrite rule proxying `/api/*` to your Render backend URL.

## 5. Optional PostgreSQL / MySQL Schema Equivalent
If migrating from MongoDB to PostgreSQL or MySQL:
```sql
CREATE TABLE projects (
  id SERIAL PRIMARY KEY,
  title VARCHAR(120) NOT NULL,
  category VARCHAR(32) NOT NULL DEFAULT 'Future Plans',
  description TEXT NOT NULL,
  tech_stack TEXT[] NOT NULL DEFAULT '{}',
  github_url TEXT DEFAULT '',
  live_url TEXT DEFAULT '',
  timeframe VARCHAR(60) DEFAULT '2026',
  organization VARCHAR(100) DEFAULT '',
  certificate_id VARCHAR(60) DEFAULT '',
  has_cipher_demo BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE messages (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(160) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```
