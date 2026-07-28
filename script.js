// ===========================
// CALCULATOR
// ===========================

const display = document.getElementById("display");


// Add value to display
function appendValue(value) {
    display.value += value;
}


// Clear display
function clearDisplay() {
    display.value = "";
}


// Delete last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}


// Calculate result
function calculate() {

    try {

        if (display.value === "") {
            return;
        }

        // Convert percentage
        let expression = display.value.replace(
            /(\d+(\.\d+)?)%/g,
            "($1/100)"
        );

        let result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!isFinite(result)) {
            display.value = "Error";
        } else {
            display.value = result;
        }

    } catch (error) {

        display.value = "Error";

    }

}

// ===========================
// KEYBOARD SUPPORT
// ===========================

document.addEventListener("keydown", function(event) {

    const key = event.key;

    // Numbers and decimal point
    if (
        (key >= "0" && key <= "9") ||
        key === "."
    ) {
        appendValue(key);
    }

    // Operators
    else if (
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/"
    ) {
        appendValue(key);
    }

    // Percentage
    else if (key === "%") {
        appendValue("%");
    }

    // Enter or = → Calculate
    else if (key === "Enter" || key === "=") {
        calculate();
    }

    // Backspace → Delete
    else if (key === "Backspace") {
        deleteLast();
    }

    // Escape → Clear
    else if (key === "Escape") {
        clearDisplay();
    }

});