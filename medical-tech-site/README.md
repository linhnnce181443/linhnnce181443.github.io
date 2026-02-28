# Medical Technology Website

This project contains a **React** frontend and a **Node.js/Express** backend for a medical technology themed website.

## Structure

- `server/` - Express API serving data
- `client/` - React application (set up with Vite or Create React App)

## Getting Started

### Backend

```bash
cd server
npm install
npm run dev   # uses nodemon
```

The Express API exposes the following endpoints for demo data (in-memory):
- `GET /` - health check
- `GET /api/technologies` - list all tech items
- `GET /api/technologies/:id` - single item
- `POST /api/technologies` - add new (body: `{ name, description }`)
- `PUT /api/technologies/:id` - update
- `DELETE /api/technologies/:id` - remove

You can test the API with curl, Postman, or the React frontend.

### Frontend

```
cd client
npx create-react-app .    # scaffold full CRA if not yet created
npm install
npm start
```

The React app uses `react-router-dom` and `axios` to talk to the backend. Feel free to customize components.

## Deployment

You can deploy the client and server to services like Heroku, Vercel, or Netlify + serverless functions.

Welcome to the medical tech site!