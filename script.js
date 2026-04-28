// 1. Define the Menu Object (Key-Value Pairs)
const menuPrices = {
    "burger": 60,
    "fries": 50,
    "fishbol": 20,
    "kikiam": 25
};

// 2. Initialize an array to hold the current order
let currentOrder = [];

// 3. Grab the DOM elements we need to interact with
const choiceSelect = document.getElementById('food-choice');
const quantityInput = document.getElementById('quantity');
const addButton = document.getElementById('add-btn');
const orderList = document.getElementById('order-list');
const totalAmountDisplay = document.getElementById('total-amount');

// 4. Add Event Listener to the Button
addButton.addEventListener('click', function() {
    
    // Get the values the user selected/typed
    const selectedItem = choiceSelect.value;
    const quantity = parseInt(quantityInput.value);

    // Validate quantity (make sure it's a positive number)
    if (quantity <= 0 || isNaN(quantity)) {
        alert("Please enter a valid quantity.");
        return;
    }

    // Look up the price using the object key
    const price = menuPrices[selectedItem];
    const lineTotal = price * quantity;

    // Create an object for this specific order item and add it to the array
    const orderItem = {
        name: selectedItem,
        qty: quantity,
        total: lineTotal
    };
    currentOrder.push(orderItem);

    // Update the screen
    updateDOM();
});

// 5. Function to refresh the visual list and calculate the total
function updateDOM() {
    // Clear the current list HTML
    orderList.innerHTML = '';
    
    let runningTotal = 0;

    // Loop through the order array and create list items
    currentOrder.forEach(function(item) {
        // Create a new <li> element
        const li = document.createElement('li');
        
        // Format the text (capitalize first letter of name)
        const formattedName = item.name.charAt(0).toUpperCase() + item.name.slice(1);
        li.textContent = `${formattedName} (x${item.qty}) - ${item.total} pesos`;
        
        // Append to the list
        orderList.appendChild(li);

        // Add to the running total
        runningTotal += item.total;
    });

    // Update the total text on the screen
    totalAmountDisplay.textContent = runningTotal;
}