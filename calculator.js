let history = [];

function add(a, b) {
  let result = a + b;
  history.push(a + " + " + b + " = " + result);
  return result;
}

function subtract(a, b) {
  let result = a - b;
  history.push(a + " - " + b + " = " + result);
  return result;
}

function multiply(a, b) {
  let result = a * b;
  history.push(a + " * " + b + " = " + result);
  return result;
}

function divide(a, b) {
  if (b === 0) {
    history.push(a + " / " + b + " = ERROR");
    return "Cannot divide by zero";
  }
  let result = a / b;
  history.push(a + " / " + b + " = " + result);
  return result;
}

function showHistory() {
  if (history.length === 0) {
    console.log("No calculations yet.");
    return;
  }
  for (let i = 0; i < history.length; i++) {
    console.log(history[i]);
  }
}


console.log(add(2, 3));
console.log(subtract(10, 5));
console.log(multiply(4, 2));
console.log(divide(8, 2));
console.log(divide(5, 0));
showHistory();