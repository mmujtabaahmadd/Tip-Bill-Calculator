
// Get HTML elements
const billInput = document.getElementById("bill");
const tipInput = document.getElementById("tip");
const peopleInput = document.getElementById("people");

const tipAmountDisplay = document.getElementById("tipAmount");
const totalDisplay = document.getElementById("total");
const perPersonDisplay = document.getElementById("perPerson");

const resetButton = document.getElementById("reset");

// Calculate bill
function calculateBill() {

    // Get input values
    const bill = parseFloat(billInput.value);
    const tip = parseFloat(tipInput.value);
    const people = parseInt(peopleInput.value);

    // Validate inputs
    if (
        isNaN(bill) || bill < 0 ||
        isNaN(tip) || tip < 0 ||
        isNaN(people) || people <= 0
    ) {
        tipAmountDisplay.textContent = "0.00";
        totalDisplay.textContent = "0.00";
        perPersonDisplay.textContent = "0.00";
        return;
    }

    // Calculate tip amount
    const tipAmount = (bill * tip) / 100;

    // Calculate total bill
    const totalBill = bill + tipAmount;

    // Calculate each person's share
    const perPerson = totalBill / people;

    // Display results
    tipAmountDisplay.textContent = tipAmount.toFixed(2);
    totalDisplay.textContent = totalBill.toFixed(2);
    perPersonDisplay.textContent = perPerson.toFixed(2);
}

// Update calculations automatically
billInput.addEventListener("input", calculateBill);
tipInput.addEventListener("input", calculateBill);
peopleInput.addEventListener("input", calculateBill);

// Reset calculator
resetButton.addEventListener("click", function() {

    billInput.value = "";
    tipInput.value = 15;
    peopleInput.value = 1;

    tipAmountDisplay.textContent = "0.00";
    totalDisplay.textContent = "0.00";
    perPersonDisplay.textContent = "0.00";

});
