# Travel Planner AI

A polished travel-planning web app. Enter destination, budget, travel dates, food preference and travel style; the app generates famous places, restaurants, a day-wise itinerary, and an estimated budget breakdown.

## Features
- Modern responsive UI with hero image, animated cards, filters and itinerary timeline
- Destination search with popular-place and restaurant recommendations
- Budget calculator: travel, stay, food, activities and total
- Day-wise itinerary generator
- AI-ready backend: Flask API endpoint that can use OpenAI-compatible APIs
- Works offline using a built-in destination dataset; enable AI with an API key

## Project structure
travel-planner-ai/
├── index.html
├── css/style.css
├── js/app.js
├── js/data.js
├── server/server.py
├── server/requirements.txt
├── server/.env.example
└── README.md

## Run frontend only
Open `index.html` in a browser, or run:
```bash
python -m http.server 5500
```
Then visit http://localhost:5500

## Run AI backend
```bash
cd server
pip install -r requirements.txt
copy .env.example .env   # Windows
# or: cp .env.example .env  # macOS/Linux
python server.py
```
Backend runs at http://127.0.0.1:5000

Set your API key in `.env`:
```env
OPENAI_API_KEY=your_api_key_here
OPENAI_MODEL=gpt-4o-mini
```

## How it works
1. User enters destination, dates, budget, food preference and travel style.
2. Frontend validates input and displays a loading state.
3. It checks the local dataset for matching destination recommendations.
4. It calls `/api/plan` for AI-generated itinerary and restaurant suggestions.
5. If the backend/API is unavailable, it gracefully falls back to the offline planner.
6. Results display places, restaurants, itinerary, budget breakdown and travel tips.

## For college submission
Include this in your report:
- Problem statement
- Objectives
- System architecture
- Modules: UI, planner engine, budget calculator, AI service, fallback dataset
- Technologies: HTML, CSS, JavaScript, Flask, REST API, AI API
- Future scope: hotel booking, maps, weather, user accounts, saved trips
