import React, { useState } from 'react';

function BMICalculator() {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [classification, setClassification] = useState('');

  const calculateBMI = () => {
    const h = parseFloat(height) / 100; // cm to m
    const w = parseFloat(weight);
    if (h > 0 && w > 0) {
      const calculatedBMI = w / (h * h);
      setBmi(calculatedBMI.toFixed(2));
      if (calculatedBMI < 18.5) setClassification('Underweight');
      else if (calculatedBMI < 24.9) setClassification('Normal weight');
      else if (calculatedBMI < 29.9) setClassification('Overweight');
      else setClassification('Obese');
    } else {
      setBmi(null);
      setClassification('Invalid input');
    }
  };

  return (
    <div className="bmi-calculator">
      <h2>BMI Calculator</h2>
      <div>
        <label>Height (cm):</label>
        <input
          type="number"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          placeholder="170"
        />
      </div>
      <div>
        <label>Weight (kg):</label>
        <input
          type="number"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          placeholder="70"
        />
      </div>
      <button onClick={calculateBMI}>Calculate BMI</button>
      {bmi && (
        <div>
          <p>Your BMI: {bmi}</p>
          <p>Classification: {classification}</p>
        </div>
      )}
    </div>
  );
}

export default BMICalculator;
