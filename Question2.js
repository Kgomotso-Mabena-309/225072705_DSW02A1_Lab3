let totalRemovedItems = 0; // tracks the number of deleted items

// Wait for HTML to load
document.addEventListener("DOMContentLoaded", function () {
  // Get elements
  const addButton = document.getElementById("add");
  const removeButton = document.getElementById("remove");
  const itemInput = document.getElementById("item");
  const buttonDiv = document.querySelector("div");

  // Create and insert the list under buttons and texxtbox
  const list = document.createElement("ul");
  list.id = "list";
  buttonDiv.insertAdjacentElement("afterend", list);

  // Add event listeners
  addButton.addEventListener("click", addItem);
  removeButton.addEventListener("click", removeItem);

  // Function to add items to the list
  function addItem() {
    let itemText = itemInput.value.trim();

    if (itemText !== "") {
      // Split input by spaces and add each word as a separate list item
      let words = itemText.split(" ");

      words.forEach(function (word) {
        if (word !== "") {
          let listItem = document.createElement("li");
          listItem.innerText = word;
          list.appendChild(listItem);
        }
      });
    }

    itemInput.value = "";
  }

  // Function to remove items from the list
  function removeItem() {
    let itemText = itemInput.value.trim().toLowerCase();
    let listItems = list.getElementsByTagName("li");
    let itemRemoved = false;

    for (let i = 0; i < listItems.length; i++) {
      if (listItems[i].innerText.trim().toLowerCase() === itemText) {
        let removedItemText = listItems[i].innerText;
        list.removeChild(listItems[i]);

        // shows the removed item text
        let removedTextElement = document.getElementById("removed-text");
        if (!removedTextElement) {
          removedTextElement = document.createElement("p");
          removedTextElement.id = "removed-text";
          document.body.appendChild(removedTextElement);
        }
        removedTextElement.innerHTML = `<b style="color: red">${removedItemText}</b> <span style="color: green">(${++totalRemovedItems} items removed)</span>`;

        // Shows the count
        let countDisplay = document.getElementById("count-display");
        if (!countDisplay) {
          countDisplay = document.createElement("p");
          countDisplay.id = "count-display";

          let buttonDiv = document.querySelector("div");
          buttonDiv.insertAdjacentElement("afterend", countDisplay);
        }

        itemRemoved = true;
        applyColors(list);
        break;
      }
    }

    if (!itemRemoved) {
      alert("Item not found in the list!");
    }

    itemInput.value = "";
  }

  // The function to apply colors to the list items
  function applyColors(list) {
    let listItems = list.getElementsByTagName("li");

    for (let i = 0; i < listItems.length; i++) {
      if ((i + 1) % 2 === 0) {
        listItems[i].style.backgroundColor = "yellow";
      } else {
        listItems[i].style.backgroundColor = "white";
      }
    }
  }
});
