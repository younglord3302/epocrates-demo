import React, { useState } from 'react';
import drugs from './drugs.json';

function InteractionChecker() {
  const [drug1, setDrug1] = useState('');
  const [drug2, setDrug2] = useState('');
  const [interactions, setInteractions] = useState([]);

  const checkInteractions = () => {
    const d1 = drugs.find(d => d.name.toLowerCase() === drug1.toLowerCase());
    const d2 = drugs.find(d => d.name.toLowerCase() === drug2.toLowerCase());
    if (!d1 || !d2) {
      setInteractions(['One or both drugs not found in database.']);
      return;
    }
    const foundInteractions = [];
    d1.interactions.forEach(inter => {
      if (inter.toLowerCase().includes(drug2.toLowerCase())) {
        foundInteractions.push(`${d1.name} with ${drug2}: ${inter}`);
      }
    });
    d2.interactions.forEach(inter => {
      if (inter.toLowerCase().includes(drug1.toLowerCase())) {
        foundInteractions.push(`${d2.name} with ${drug1}: ${inter}`);
      }
    });
    if (foundInteractions.length === 0) {
      setInteractions(['No known interactions found.']);
    } else {
      setInteractions(foundInteractions);
    }
  };

  return (
    <div className="interaction-checker">
      <h2>Drug Interaction Checker</h2>
      <input
        type="text"
        placeholder="Enter first drug name"
        value={drug1}
        onChange={(e) => setDrug1(e.target.value)}
      />
      <input
        type="text"
        placeholder="Enter second drug name"
        value={drug2}
        onChange={(e) => setDrug2(e.target.value)}
      />
      <button onClick={checkInteractions}>Check Interaction</button>
      <div className="interactions-result">
        {interactions.map((int, index) => (
          <p key={index}>{int}</p>
        ))}
      </div>
    </div>
  );
}

export default InteractionChecker;
