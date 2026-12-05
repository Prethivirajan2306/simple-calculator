# Ex04 Simple Calculator - React Project

## Date:05-12-2026
## Name : Prethivirajan L
## Reg No : 212224040251

## AIM
To  develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM
### STEP 1
Create a React App.

### STEP 2
Open a terminal and run:
  <ul><li>npx create-react-app simple-calculator</li>
  <li>cd simple-calculator</li>
  <li>npm start</li></ul>

### STEP 3
Inside the src/ folder, create a new file Calculator.js and define the basic structure.

### STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), and equal (=).

### STEP 5
Create a new file Calculator.css in src/ and add the styling.

### STEP 6
Open src/App.js and modify it.

### STEP 7
Start the development server.
  npm start

### STEP 8
Open http://localhost:3000/ in the browser.

### STEP 9
Test the calculator by entering numbers and operations.

### STEP 10
Fix styling issues and refine content placement.

### STEP 11
Deploy the website.

### STEP 12
Upload to GitHub Pages for free hosting.

## PROGRAM

<<<<<<< HEAD
## Calculator.jsx
```java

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

```
## Calculator.css
```css

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: #e8edf5;
  font-family: Arial, sans-serif;
}

.calculator {
  width: 320px;
  margin: 80px auto;
  padding: 25px;
  background: #222831;
  border-radius: 15px;
  text-align: center;
  box-shadow: 0 8px 20px #999;
}

.calculator h2 {
  color: white;
  margin-bottom: 20px;
}

.calculator input {
  width: 100%;
  height: 55px;
  margin-bottom: 20px;
  font-size: 25px;
  text-align: right;
  padding: 10px;
  border: none;
  border-radius: 8px;
  background: white;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.buttons button {
  padding: 17px;
  font-size: 20px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  background: #eeeeee;
}

.buttons button:hover {
  background: orange;
  color: white;
}


```
## index.css
```css

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  min-width: 320px;
  font-family: Arial, sans-serif;
}
```
## App.jsx
```jsx

import React from 'react';
import Calculator from './Calculator';

function App() {
  return (
    <div>
      <Calculator />
    </div>
  );
}

export default App;
```


=======
>>>>>>> b600c0adf8cd6e0b99fcce967e15e39f9ad25ab5


## OUTPUT


<<<<<<< HEAD
![alt text](<images/Screenshot (247).png>)


=======
>>>>>>> b600c0adf8cd6e0b99fcce967e15e39f9ad25ab5
## RESULT
The program for developing a simple calculator in React.js is executed successfully.
