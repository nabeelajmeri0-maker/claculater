let display = document.getElementById('display');
let currentInput = '';

function appendValue(value) {
  if (currentInput === '' && (value === '+' || value === '*' || value === '/' || value === '-')) return;
  currentInput += value;
  display.textContent = currentInput;
}

function clearDisplay() {
  currentInput = '';
  display.textContent = '0';
}

function deleteLast() {
  currentInput = currentInput.slice(0, -1);
  display.textContent = currentInput || '0';
}

function calculateResult() {
  try {
    currentInput = eval(currentInput).toString();
    display.textContent = currentInput;
  } catch (e) {
    display.textContent = 'Error';
    currentInput = '';
  }
}

