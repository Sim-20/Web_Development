let expression = "";
const screen = document.getElementById("display");

function append(value) {
    expression += value; 
    screen.textContent = expression;
}

function clearAll() {
    expression = "";
    screen.textContent = "0";
}

function erase() {
    expression = expression.slice(0, -1);
    screen.textContent = expression === "" ? "0" : expression;
}

function calculate() {
    const parts = expression.split(/(?<=\d)([+\-*/])/);
    if(parts.length < 3 || parts[2] === "") {
        screen.textContent = "error";
        expression = "";
        return;
    }

    const num1 = Number(parts[0]);
    const operator = parts[1];
    const num2 = Number(parts[2]);
    let result;


    if (operator === "+") { 
        result = num1 + num2;
    } else if (operator === "-") { 
        result = num1 - num2;
    } else if (operator === "*") { 
        result = num1 * num2;
    } else if (operator === "/") {
        result = num2 == 0? "cannot divide by 0" : num1/num2;
    }

    screen.textContent = result;
    expression = typeof result === "number" ? result.toString() : "";
}