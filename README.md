# Visa Prediction Project

This is a sample application that predicts visa approval using a React frontend and a FastAPI backend.

## Frontend (React + Vite)

Install dependencies and start dev server:

```bash
npm install
npm run dev
```

By default Vite will serve the app at `http://localhost:5173/` (port may change if in use).

The prediction form sends POST requests to `http://localhost:8000/predict`.

## Backend (Node / Express)

A lightweight Node.js API lives in the `backend/` folder. It mirrors the earlier Python logic but avoids compatibility issues with newer Python releases.

### Setup

```bash
cd backend
npm install
```

### Running

```bash
npm start
```

The API will listen at `http://localhost:8000`.

### Endpoints

- `GET /health` – health check (returns `{status:"ok"}`)
- `POST /predict` – send a JSON body with the same fields used by the frontend form; returns a prediction object
- `GET /history` – returns the list of previous prediction requests (stored in memory)

## Notes

* The frontend uses `fetch` to contact the backend and falls back to a local mocked implementation if the server is unreachable.
* All history is currently stored in-memory on the backend and in `localStorage` on the client.
* CORS is enabled for all origins so the React dev server can communicate with the API during development.
* If you run into the `TypeError: ForwardRef._evaluate() missing 1 required keyword-only argument: 'recursive_guard'` error when starting the backend, make sure you're using Python 3.11 or earlier, or upgrade FastAPI/Pydantic to compatible versions.
