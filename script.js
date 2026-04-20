/*
PSEUDOCODE:

START
1. Get first number
2. Get second number
3. Validate inputs
4. Perform calculations
5. Display results accessibly
END
*/

function calculate() {

    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    let output = document.getElementById("output");

    // Input validation (Accessibility + usability)
    if (isNaN(num1) || isNaN(num2)) {
        output.innerHTML = "⚠️ Please enter valid numbers.";
        return;
    }

    // Prevent division by zero
    if (num2 === 0) {
        output.innerHTML = "⚠️ Cannot divide by zero.";
        return;
    }

    // Calculations
    let sum = num1 + num2;
    let product = num1 * num2;
    let difference = num1 - num2;
    let quotient = num1 / num2;
    let bigger;
    let equal;

    if (num1 > num2) {
        bigger = num1;
    }
    else if (num2 > num1) {
        bigger = num2;
    }
    else if (num1 === num2) {
        equal = "Both numbers are equal";
        bigger = equal;
    }
    
    // Output results
    output.innerHTML = "Sum: " + sum + "<br>" + 
    "Product: " + product + "<br>" + 
    "Difference: " + difference + "<br>" + 
    "Quotient: " + quotient + "<br>";

    // Display bigger number or equality message
        if (bigger) {
        output.innerHTML = "Sum: " + sum + "<br>" + 
        "Product: " + product + "<br>" + 
        "Difference: " + difference + "<br>" + 
        "Quotient: " + quotient + "<br>" +
        bigger + " is bigger.";
        return;
    }
        else if (equal) {
        output.innerHTML = 
        output.innerHTML = "Sum: " + sum + "<br>" + 
        "Product: " + product + "<br>" + 
        "Difference: " + difference + "<br>" + 
        "Quotient: " + quotient + "<br>" +
        equal;
        return;
    }
    
}