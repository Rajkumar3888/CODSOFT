let display = document.getElementById("display");

// Add numbers/operators to display
function append(value) {
    display.value += value;
}

// Clear entire screen
function clearDisplay() {
    display.value = "";
}

// Delete last character
function delChar() {
    display.value = display.value.slice(0, -1);
}

// Calculate the expression
function calculate() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}
