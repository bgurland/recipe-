# Recipe Box

A full-stack recipe app to save, comment, and modify recipes.

## Features
- Create, view, edit, and delete recipes
- Categorize recipes and filter by category
- Search recipes by title or description
- Add and delete comments on recipes
- Store prep time, cook time, and servings

## Tech Stack
- **Frontend**: React + Vite + React Router
- **Backend**: Node.js + Express
- **Database**: SQLite (via better-sqlite3)

## Getting Started

### Install dependencies
```bash
cd server && npm install
cd ../client && npm install
```

### Run the app
Open two terminals:

```bash
# Terminal 1 – API server (port 3001)
cd server && npm start

# Terminal 2 – React dev server (port 5173)
cd client && npm run dev
```

Then open http://localhost:5173

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | /api/recipes | List recipes (supports ?search= and ?category=) |
| POST | /api/recipes | Create a recipe |
| GET | /api/recipes/:id | Get a recipe with comments |
| PUT | /api/recipes/:id | Update a recipe |
| DELETE | /api/recipes/:id | Delete a recipe |
| POST | /api/recipes/:id/comments | Add a comment |
| DELETE | /api/comments/:id | Delete a comment |
| GET | /api/categories | List all used categories |
