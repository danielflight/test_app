from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Allow React frontend to talk to backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # React dev server
    allow_methods=["*"],
    allow_headers=["*"],
)

# Example ML/RL function
def my_model(x: float) -> float:
    return x * 2  # replace with actual ML/RL logic

# API endpoint
@app.get("/predict")
def predict(x: float):
    result = my_model(x)
    return {"input": x, "prediction": result}
