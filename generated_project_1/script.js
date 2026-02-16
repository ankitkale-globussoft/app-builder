// script.js
// Core calculator logic, event handling, and UI updates

document.addEventListener('DOMContentLoaded', () => {
  // -------------------- State Management --------------------
  const calculatorState = {
    currentInput: '0', // string representation of the number being entered
    previousValue: null, // numeric value stored before an operator is pressed
    operator: null, // '+', '-', '*', '/' etc.
    resetNext: false, // flag to clear currentInput on next digit entry
  };

  // -------------------- Utility Functions --------------------
  const displayElement = document.getElementById('display');

  function formatNumber(num) {
    // Limit precision to 10 decimal places, then trim unnecessary zeros
    const fixed = Number(num).toFixed(10);
    // Remove trailing zeros and possible trailing decimal point
    return fixed.replace(/\.?(0+)$|\.$/g, (match, p1) => (p1 ? '' : '.'));
  }

  function updateDisplay() {
    // Show currentInput unless it's empty, in which case show 0 or previousValue
    if (calculatorState.currentInput !== '') {
      displayElement.textContent = calculatorState.currentInput;
    } else if (calculatorState.previousValue !== null) {
      displayElement.textContent = formatNumber(calculatorState.previousValue);
    } else {
      displayElement.textContent = '0';
    }
  }

  function clearAll() {
    calculatorState.currentInput = '0';
    calculatorState.previousValue = null;
    calculatorState.operator = null;
    calculatorState.resetNext = false;
    updateDisplay();
  }

  function backspace() {
    if (calculatorState.resetNext) {
      // If we are supposed to reset on next input, treat backspace as clearing
      clearAll();
      return;
    }
    if (calculatorState.currentInput.length > 1) {
      calculatorState.currentInput = calculatorState.currentInput.slice(0, -1);
    } else {
      // If only one character left, reset to '0'
      calculatorState.currentInput = '0';
    }
    updateDisplay();
  }

  function appendDigit(digit) {
    // Handles both numeric digits and decimal point ('.')
    if (calculatorState.resetNext) {
      // Start fresh after an operator was pressed
      calculatorState.currentInput = digit === '.' ? '0.' : digit;
      calculatorState.resetNext = false;
      updateDisplay();
      return;
    }

    if (digit === '.') {
      // Prevent multiple decimal points
      if (!calculatorState.currentInput.includes('.')) {
        calculatorState.currentInput += '.';
      }
    } else {
      // Prevent leading zeros like "00" or "01"
      if (calculatorState.currentInput === '0') {
        calculatorState.currentInput = digit; // replace leading zero
      } else {
        calculatorState.currentInput += digit;
      }
    }
    updateDisplay();
  }

  function setOperator(op) {
    // If there is already a pending operation, compute it first
    if (calculatorState.operator && !calculatorState.resetNext) {
      calculate();
    }
    // Store the current input as previous value
    const value = parseFloat(calculatorState.currentInput);
    calculatorState.previousValue = isNaN(value) ? 0 : value;
    calculatorState.operator = op;
    calculatorState.resetNext = true; // next digit starts a new number
  }

  function calculate() {
    if (calculatorState.operator === null || calculatorState.previousValue === null) {
      return; // nothing to compute
    }
    const current = parseFloat(calculatorState.currentInput);
    const prev = calculatorState.previousValue;
    let result;
    switch (calculatorState.operator) {
      case '+':
        result = prev + current;
        break;
      case '-':
        result = prev - current;
        break;
      case '*':
        result = prev * current;
        break;
      case '/':
        if (current === 0) {
          // Division by zero error handling
          displayElement.textContent = 'Error';
          setTimeout(clearAll, 1500);
          return;
        }
        result = prev / current;
        break;
      default:
        return;
    }
    // Format result to avoid floating‑point noise
    const formatted = formatNumber(result);
    calculatorState.currentInput = formatted;
    calculatorState.previousValue = null;
    calculatorState.operator = null;
    calculatorState.resetNext = true; // allow chaining calculations
    updateDisplay();
  }

  // -------------------- Event Listeners --------------------
  const buttons = document.querySelectorAll('.buttons button');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const action = btn.getAttribute('data-action');
      const value = btn.getAttribute('data-value');
      switch (action) {
        case 'digit':
          appendDigit(value);
          break;
        case 'decimal':
          appendDigit('.');
          break;
        case 'operator':
          setOperator(value);
          break;
        case 'equals':
          calculate();
          break;
        case 'clear':
          clearAll();
          break;
        case 'backspace':
          backspace();
          break;
        default:
          // No action needed
          break;
      }
    });
  });

  // Keyboard support
  document.addEventListener('keydown', (e) => {
    const key = e.key;
    if (key >= '0' && key <= '9') {
      appendDigit(key);
    } else if (key === '.' || key === ',') {
      // Accept both '.' and ',' as decimal separators (comma will be treated as dot)
      appendDigit('.');
    } else if (key === '+' || key === '-' || key === '*' || key === '/' || key === 'x' || key === 'X') {
      const op = key === 'x' || key === 'X' ? '*' : key;
      setOperator(op);
    } else if (key === 'Enter' || key === '=') {
      calculate();
    } else if (key === 'Backspace') {
      backspace();
    } else if (key === 'Delete' || key === 'Escape') {
      clearAll();
    }
  });

  // Initialise display
  updateDisplay();
});
