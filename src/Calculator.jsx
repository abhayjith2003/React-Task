import React, { useState } from 'react';
import './App.css';

const Calculator = ({ navigateTo }) => {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [result, setResult] = useState('0');

  const calculate = (operator) => {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);

    if (isNaN(n1) || isNaN(n2)) {
      setResult('Invalid Input');
      return;
    }

    let res = 0;
    switch (operator) {
      case '+':
        res = n1 + n2;
        break;
      case '-':
        res = n1 - n2;
        break;
      case '*':
        res = n1 * n2;
        break;
      case '/':
        res = n2 !== 0 ? n1 / n2 : 'Error (Div by 0)';
        break;
      case '%':
        res = n1 % n2;
        break;
      default:
        return;
    }
    
    // Round to 4 decimal places to avoid long floats if needed, or leave as is.
    if (typeof res === 'number') {
        // avoid things like 0.300000000004
        setResult(Math.round(res * 10000) / 10000);
    } else {
        setResult(res);
    }
  };

  return (
    <div className="calc-page-bg">
      <div className="new-simple-calc-card">
        <h2 className="calc-title">Simple Calculator</h2>
        
        <div className="calc-inputs-row">
          <input 
            type="number" 
            placeholder="Enter first number"
            value={num1}
            onChange={(e) => setNum1(e.target.value)}
            className="calc-input"
          />
          <input 
            type="number" 
            placeholder="Enter second number"
            value={num2}
            onChange={(e) => setNum2(e.target.value)}
            className="calc-input"
          />
        </div>
        
        <div className="calc-operators-row">
          <button className="calc-op-btn" onClick={() => calculate('+')}>+</button>
          <button className="calc-op-btn" onClick={() => calculate('-')}>-</button>
          <button className="calc-op-btn" onClick={() => calculate('*')}>*</button>
          <button className="calc-op-btn" onClick={() => calculate('/')}>/</button>
          <button className="calc-op-btn" onClick={() => calculate('%')}>%</button>
        </div>
        
        <div className="calc-result">
          Result: {result}
        </div>
        
        <button 
            className="back-btn" 
            onClick={() => navigateTo('home')}
            style={{marginTop: '30px', fontSize: '14px', padding: '5px 10px'}}
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default Calculator;
