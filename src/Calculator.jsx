
import React, { useState } from 'react';
import './Calculator.css';

function Calculator() {
  const [display, setDisplay] = useState('');

  const handleClick = (value) => {
    setDisplay(display + value);
  };

  const clear = () => {
    setDisplay('');
  };

  const calculate = () => {
    try {
      if (!/^[0-9+\-*/.() ]+$/.test(display)) {
        throw new Error('Invalid');
      }

      const result = Function('"use strict"; return (' + display + ')')();

      if (!Number.isFinite(result)) {
        throw new Error('Invalid');
      }

      setDisplay(String(result));
    } catch {
      setDisplay('Error');
    }
  };

  return (
    <div className="calculator">
      <h2>Simple Calculator</h2>

      <input type="text" value={display} readOnly />

      <div className="buttons">
        {['7','8','9','/',
          '4','5','6','*',
          '1','2','3','-',
          'C','0','=','+'].map((item) => (
          <button key={item} onClick={() => {
            if (item === 'C') clear();
            else if (item === '=') calculate();
            else handleClick(item);
          }}>
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Calculator;
