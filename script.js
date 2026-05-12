const display = document.getElementById("display");

// Add value
const press = (value) => {
    display.value += value;
};

// Clear display
const clearDisplay = () => {
    display.value = "";
};

// Calculate result
const calculate = () => {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
};