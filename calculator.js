
let calculation = "";
let calculated = false;
const resultCal = document.getElementById("result");

function displayCalculation() {
    resultCal.value = calculation.replace(/\*/g, '×').replace(/\//g, '÷');
}


function isOperator(char) {
    return ['+', '-', '*', '/', '.'].includes(char);
}

function convertOperator(op) {
    if (op === '÷') return '/';
    if (op === '×') return '*';
    return op;
}

function clearIfCal() {
    if (calculated) {
        calculation = "";
        calculated = false;
    }
}

function updateNum(num) {
    clearIfCal();
    if (num === ".") {
        const parts = calculation.split(/[\+\-\*\/]/);
        const lastNum = parts[parts.length - 1];
        if (lastNum.includes(".")) return;
    }

    calculation += num;
    displayCalculation();

}

function updateOperator(operator) {
    operator = convertOperator(operator);
    clearIfCal();
    if (calculation === "" && ['*', '/'].includes(operator)) return;

    const lastChar = calculation.slice(-1);
    if (isOperator(lastChar)) {
        calculation = calculation.slice(0, -1);
    }

    calculation += `${operator}`;
    displayCalculation();
}

function cal() {
    try {
        if (!calculation) return;
        if (isOperator(calculation.slice(-1))) {
            calculation = calculation.slice(0, -1);
        }
        calculation = math.evaluate(calculation).toString();
        displayCalculation();
        calculated = true;
    } catch {
        resultCal.value = "Error";
        calculation = "";
        calculated = false;
    }

}

function clearResult() {
    calculation = "";
    calculated = false;
    displayCalculation();
}

document.querySelectorAll('.btn-number').forEach((btn) => {
    btn.addEventListener('click', () => {
        updateNum(btn.textContent);
    });
});

document.querySelectorAll('.opt-but').forEach((btn) => {
    btn.addEventListener('click', () => {
        updateOperator(btn.textContent);
    });
});

document.querySelector('.clear-but')
    .addEventListener('click', clearResult);

document.querySelector('.equal-but')
    .addEventListener('click', cal);

document.addEventListener('keydown', (event) => {
    if (!isNaN(event.key)) {
        updateNum(event.key);
    } else if (['+', '-', '*', '/', '.'].includes(event.key)) {
        updateOperator(event.key);
    } else if (event.key === 'Enter') {
        cal();
    } else if (event.key === 'Backspace') {
        calculation = calculation.slice(0, -1);
        displayCalculation();
    } else if (event.key === 'Escape') {
        clearResult();
    }
})