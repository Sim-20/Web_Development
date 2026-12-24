let display = document.getElementById("display");
let num1 = 0;
let num2 = 0;
let numbersEntered = false;

function enterNumbers() {
    let first = prompt("Enter first no.");
    if (first === null || first.trim() === "" || isNaN(first)) {
        alert("Enter a valid 1st number");
        return;
    }

    let second = prompt("Enter second no.");
    if (second === null || second.trim() === "" || isNaN(second)) {
        alert("Enter a valid 2nd no.");
        return;
    }

    num1 = Number(first);
    num2 = Number(second);
    numbersEntered = true;
    display.innerText = num1 + " ? " + num2;
}

function calculate(operator) {
    if (!numbersEntered) {
        alert("Please enter both nos. first");
        return;
    }

    let result;
    switch (operator) {
        case "+":
            result = num1 + num2;
            break;
        case "-":
            result = num1 - num2;
            break;
        case "*":
            result = num1 * num2;
            break;
        case "/":
            if (num2 === 0) {
                alert("Cannot divide by 0");
                return;
            }
            result = num1 / num2;
            break;
        default:
            alert("Invalid operator");
            return;
    }

    display.innerText = result;
    alert("Result = " + result);
    numbersEntered = false;
}

function clearDisplay() {
    num1 = 0;
    num2 = 0;
    numbersEntered = false;
    display.innerText = "0";
}





















// let display = document.getElementById("display");

// let num1 = 0;
// let num2 = 0;
// let numbersEntered = false;

// function enterNumbers() {

//     let first = prompt("Enter first number:");

//     if (first === null || first.trim() === "" || isNaN(first)) {
//         alert("Enter a valid first number!");
//         return;
//     }

//     let second = prompt("Enter second number:");

//     if (second === null || second.trim() === "" || isNaN(second)) {
//         alert("Enter a valid second number!");
//         return;
//     }

//     num1 = Number(first);
//     num2 = Number(second);

//     numbersEntered = true;

//     display.innerText = num1 + " ? " + num2;
// }

// function calculate(operator) {

//     if (!numbersEntered) {
//         alert("Please enter both numbers first!");
//         return;
//     }

//     let result;

//     switch (operator) {

//         case "+":
//             result = num1 + num2;
//             break;

//         case "-":
//             result = num1 - num2;
//             break;

//         case "*":
//             result = num1 * num2;
//             break;

//         case "/":

//             if (num2 === 0) {
//                 alert("Cannot divide by zero!");
//                 return;
//             }

//             result = num1 / num2;
//             break;

//         default:
//             alert("Invalid operator!");
//             return;
//     }

//     display.innerText = num1 + " " + operator + " " + num2 + " = " + result;

//     alert("Result = " + result);

//     numbersEntered = false;
// }

// function clearDisplay() {

//     num1 = 0;
//     num2 = 0;
//     numbersEntered = false;

//     display.innerText = "0";
// }
