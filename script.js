
// Function to add a new item
function addItem() {
  const input = document.getElementById("itemInput"); // Get the input box
  const itemText = input.value.trim(); // Get text and remove extra spaces

  if (itemText === "") { // If input is empty
    alert("Please enter an item!"); // Show a message
    return; // Stop the function
  }

  const ul = document.getElementById("groceryList"); // Get the list

  const li = document.createElement("li"); // Create a new list item
  li.textContent = itemText; // Set the text of the item

  const removeBtn = document.createElement("button"); // Create a remove button
  removeBtn.textContent = "Remove"; // Button text
  removeBtn.className = "remove-btn"; // Add CSS class
  removeBtn.onclick = function() { // When clicked
    ul.removeChild(li); // Remove the item from the list
  };

  li.appendChild(removeBtn); // Add button to the list item
  ul.appendChild(li); // Add item to the list

  input.value = ""; // Clear the input box
}