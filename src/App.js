import React, { useState } from 'react';
import './App.css';
import drugs from './drugs.json';
import InteractionChecker from './InteractionChecker';
import BMICalculator from './BMICalculator';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const filteredDrugs = drugs.filter(drug =>
    drug.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    drug.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="App">
      <header className="App-header">
        <h1>Epocrates-like Drug Reference</h1>
      </header>
      <main>
        <div className="search-container">
          <input
            type="text"
            placeholder="Search for drugs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="drugs-list">
          {filteredDrugs.map(drug => (
            <div key={drug.id} className="drug-card">
              <h3>{drug.name}</h3>
              <p><strong>Description:</strong> {drug.description}</p>
              <p><strong>Indications:</strong> {drug.indications.join(', ')}</p>
              <p><strong>Interactions:</strong> {drug.interactions.join('; ')}</p>
              <p><strong>Side Effects:</strong> {drug.sideEffects.join(', ')}</p>
              <p><strong>Dosage:</strong> {drug.dosage}</p>
            </div>
          ))}
        </div>
        <hr />
        <InteractionChecker />
        <hr />
        <BMICalculator />
      </main>
    </div>
  );
}

export default App;
