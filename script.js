const display = document.querySelector(".display");
const buttons = document.querySelectorAll(".btn");

let firstNumber = "";
let secondNumber = "";
let operator = "";
let isSecond = false;

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const value = btn.textContent;

    // AC
    if (value === "AC") {
      firstNumber = "";
      secondNumber = "";
      operator = "";
      isSecond = false;
      display.textContent = "0";
      return;
    }

    // +/- 
    if (value === "+/-") {
      if (!isSecond) {
        firstNumber = (-Number(firstNumber)).toString();
        display.textContent = firstNumber;
      } else {
        secondNumber = (-Number(secondNumber)).toString();
        display.textContent = secondNumber;
      }
      return;
    }

    // %
    if (value === "%") {
      if (!isSecond) {
        firstNumber = (Number(firstNumber) / 100).toString();
        display.textContent = firstNumber;
      } else {
        secondNumber = (Number(secondNumber) / 100).toString();
        display.textContent = secondNumber;
      }
      return;
    }

    // Operator
    if (["+", "−", "×", "÷"].includes(value)) {
      operator = value;
      isSecond = true;
      return;
    }

    // =
    if (value === "=") {
      let result = 0;

      const a = Number(firstNumber);
      const b = Number(secondNumber);

      if (operator === "+") result = a + b;
      if (operator === "−") result = a - b;
      if (operator === "×") result = a * b;
      if (operator === "÷") result = b === 0 ? "Error" : a / b;

      display.textContent = result;
      firstNumber = result.toString();
      secondNumber = "";
      operator = "";
      isSecond = false;
      return;
    }

    // Angka & titik
    if (!isSecond) {
      firstNumber += value;
      display.textContent = firstNumber;
    } else {
      secondNumber += value;
      display.textContent = secondNumber;
    }
  });
});
