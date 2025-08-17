import logo from './logo.svg';
import './App.css';
import React, { useState } from "react";

function App() {
  const [input, setInput] = useState(0);
  const [prediction, setPrediction] = useState(null);

  const getPrediction = async () => {
    const response = await fetch(`http://127.0.0.1:8000/predict?x=${input}`);
    const data = await response.json();
    setPrediction(data.prediction);
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>React + FastAPI Example</h1>
      <input
        type="number"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={getPrediction}>Predict</button>
      {prediction !== null && <p>Prediction: {prediction}</p>}
    </div>
  );
}
export default App;
