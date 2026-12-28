# Student Portal

[Open the live portal](https://student-frontend-c73e.onrender.com) · [API health check](https://student-backend-n5tc.onrender.com)

Manage student records and see student and branch totals on the dashboard. Search by name, email, or roll number. Each student needs a unique email and roll number.

The public demo allows anyone to add, edit, or delete records. Use fictional data only.

## Run locally

Install Node.js 22.12+ and npm, and have a MongoDB connection string ready.

1. Create `backend/.env` with your own MongoDB URI. Keep this file out of Git.

   ```dotenv
   MONGO_URI=mongodb://127.0.0.1:27017/studentDB
   PORT=5000
   CLIENT_URL=http://localhost:5173
   ```

2. Create `frontend/.env`.

   ```dotenv
   VITE_API_BASE_URL=http://localhost:5000/api
   ```

3. From the repository root, start the Express API in one terminal.

   ```sh
   cd backend
   npm ci
   npm run dev
   ```

4. Start the React frontend in a second terminal.

   ```sh
   cd frontend
   npm ci
   npm run dev
   ```

Open [localhost:5173](http://localhost:5173). The dashboard shows whether the API can load records from MongoDB.
