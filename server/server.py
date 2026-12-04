from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from dotenv import load_dotenv

try:
    from openai import OpenAI
except ImportError:
    OpenAI = None

load_dotenv()
app = Flask(__name__)
CORS(app)

API_KEY = os.getenv("OPENAI_API_KEY")
MODEL = os.getenv("OPENAI_MODEL", "gpt-4o-mini")
client = OpenAI(api_key=API_KEY) if API_KEY and OpenAI else None


@app.get("/")
def home():
    return jsonify({
        "status": "Travel Planner AI backend is running",
        "endpoint": "/api/plan",
        "method": "POST"
    })


@app.post("/api/plan")
def plan_trip():
    data = request.get_json(silent=True) or {}

    destination = str(data.get("destination", "")).strip()
    days = int(data.get("days", 3))
    budget = float(data.get("budget", 25000))
    travelers = int(data.get("travelers", 1))
    food = data.get("food", "any")
    style = data.get("style", "balanced")
    transport = data.get("transport", "flight")
    interests = data.get("interests", "")

    if not destination:
        return jsonify({"error": "Destination is required"}), 400

    if client:
        try:
            ai_result = generate_with_ai(
                destination, days, budget, travelers, food, style, transport, interests
            )
            return jsonify(ai_result)
        except Exception as exc:
            return jsonify({
                "error": "AI generation failed",
                "details": str(exc)
            }), 500

    return jsonify({
        "error": "AI is not configured. Add OPENAI_API_KEY to server/.env"
    }), 503


def generate_with_ai(destination, days, budget, travelers, food, style, transport, interests):
    prompt = f"""
Create a practical {days}-day travel plan.

Destination: {destination}
Travelers: {travelers}
Total budget: INR {budget}
Food preference: {food}
Travel style: {style}
Main transport: {transport}
Special interests: {interests or 'Not specified'}

Return only valid JSON with this exact structure:
{{
  "destination": "",
  "summary": "",
  "places": [
    {{"name":"", "type":"", "rating":4.5, "price":"", "image":"", "desc":""}}
  ],
  "restaurants": [
    {{"name":"", "food":"", "price":"", "rating":4.5, "area":"", "desc":""}}
  ],
  "itinerary": [
    {{"day":1, "title":"", "activities":["", "", "", ""]}}
  ],
  "budget": {{"travel":0, "stay":0, "food":0, "activities":0, "local":0}},
  "total": 0,
  "tips": ["", "", "", ""],
  "source": "AI-generated plan"
}}

Rules:
- Include 6 famous places and 5 restaurants.
- Use real or highly plausible well-known options.
- Respect the food preference.
- Keep the total budget realistic and include it in "total".
- Use Unsplash image URLs only if confident; otherwise use an empty string.
- Return JSON only, with no markdown or explanation.
"""

    response = client.chat.completions.create(
        model=MODEL,
        messages=[
            {"role": "system", "content": "You are an expert travel planner. Return only valid JSON."},
            {"role": "user", "content": prompt}
        ],
        temperature=0.6,
        response_format={"type": "json_object"}
    )

    import json
    content = response.choices[0].message.content
    return json.loads(content)


if __name__ == "__main__":
    app.run(debug=True, port=5000)
