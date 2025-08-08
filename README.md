# MERN Form Builder

A custom form builder built with the MERN stack and Tailwind CSS.

## Features
- Create forms with header images and three question types (Categorize, Cloze, Comprehension)
- Add images to questions
- Save forms and responses to MongoDB
- Modern, colorful UI

## Setup
1. Add your MongoDB connection string in `backend/index.js`.
2. Run backend:
   ```bash
   cd backend
   npm install
   npm start
   ```
3. Run frontend:
   ```bash
   cd frontend
   npm install
   npm start
   ```

## Deployment
- You can deploy the frontend to Vercel/Netlify and backend to Render/Heroku.

## Note
- Do not commit your MongoDB credentials.
- The `uploads` folder is ignored by default.
