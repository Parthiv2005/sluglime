# SlugLime Debate Platform - Deployment Notes

## Prerequisites
- Node.js (v18+)
- MongoDB (Running locally or URI provided)
- Redis (Optional, currently using in-memory socket adapter)

## Local Development
1. **Start Backend**
   ```bash
   cd server
   # Create .env file if needed
   # echo MONGODB_URI=mongodb://localhost:27017/sluglime > .env
   npm start
   ```
   Runs on http://localhost:5000

2. **Start Frontend**
   ```bash
   cd client
   npm run dev
   ```
   Runs on http://localhost:5173

## Service Architecture
- **API**: Express REST API for CRUD operations.
- **Realtime**: Socket.IO for live argument updates and scoring.
- **AI**: Modular service in `server/src/services/ai/aiEngine.js`. Currently using heuristic mocks. Replace with OpenAI/Anthropic SDKs for production.

## Database
- **MongoDB**: Stores Discussions, Arguments, and Sources.
- **Connection**: defaults to `mongodb://localhost:27017/sluglime`.

## Production Deployment
- **Frontend**: Build with `npm run build` and serve static files via Nginx or Vercel.
- **Backend**: Deploy to Render/Heroku/AWS EC2. Ensure `socket.io` uses Redis Adapter for multi-instance scaling.
