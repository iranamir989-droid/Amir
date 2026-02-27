const screen = document.querySelector(".screen");
const buttons = document.querySelector(".calc-buttons");

let currentInput = "0";
let firstNumber = null;
let operator = null;
let waitingForSecondNumber = false;

function updateScreen() {
    screen.textContent = currentInput;
}

function inputNumber(number) {
    if (waitingForSecondNumber) {
        currentInput = number;
        waitingForSecondNumber = false;
    } else {
        currentInput = currentInput === "0" ? number : currentInput + number;
    }
}

function chooseOperator(op) {
    if (operator && !waitingForSecondNumber) {
        calculate();
    }
    firstNumber = parseFloat(currentInput);
    operator = op;
    waitingForSecondNumber = true;
}

function calculate() {
    if (operator === null || waitingForSecondNumber) return;

    const secondNumber = parseFloat(currentInput);
    let result;

    switch (operator) {
        case "+":
            result = firstNumber + secondNumber;
            break;
        case "-":
            result = firstNumber - secondNumber;
            break;
        case "*":
            result = firstNumber * secondNumber;
            break;
        case "/":
            result = secondNumber === 0 ? "Error" : firstNumber / secondNumber;
            break;
        default:
            return;
    }

    currentInput = result.toString();
    operator = null;
    firstNumber = null;
}

function clearAll() {
    currentInput = "0";
    firstNumber = null;
    operator = null;
    waitingForSecondNumber = false;
}

function backspace() {
    if (currentInput.length === 1) {
        currentInput = "0";
    } else {
        currentInput = currentInput.slice(0, -1);
    }
}

buttons.addEventListener("click", function (e) {
    if (!e.target.matches("button")) return;

    const value = e.target.textContent;

    if (!isNaN(value)) {
        inputNumber(value);
    } else if (value === "C") {
        clearAll();
    } else if (value === "←") {
        backspace();
    } else if (value === "=") {
        calculate();
    } else {
        // تبدیل علامت‌های HTML به عملگرهای واقعی
        const operators = {
            "÷": "/",
            "×": "*",
            "−": "-",
            "+": "+"
        };

        chooseOperator(operators[value]);
    }

    updateScreen();
});

updateScreen();