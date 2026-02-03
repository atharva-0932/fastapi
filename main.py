from fastapi import FastAPI
from pydantic import BaseModel
import joblib
import numpy as np
from fastapi.middleware.cors import CORSMiddleware

# 1. Load the brain we just created
model = joblib.load("movie_model.pkl")

app = FastAPI()

# 2. THE HACKATHON ESSENTIAL: CORS
# This allows your React website to talk to this Python API. 
# Without this, the browser will block you for security reasons.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# 3. Define the input format
class MovieInput(BaseModel):
    budget: float
    genre: int  # 1 for Action, 0 for Drama

@app.get("/")
def home():
    return {"message": "Movie Predictor API is Online!"}

@app.post("/predict")
def predict(data: MovieInput):
    # Convert input to a 2D array for the model
    features = np.array([[data.budget, data.genre]])
    prediction = model.predict(features)
    
    result = "HIT! 🚀" if prediction[0] == 1 else "FLOP.. 📉"
    return {"prediction": result}