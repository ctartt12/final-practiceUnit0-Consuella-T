const readline = require('readline-sync')

// Inventory array: stores all meat items and their quantities
let inventory = [
  {
    name: 'T-Bones',
    quantity: 10,
  },
  {
    name: 'Porterhouse',
    quantity: 6,
  },
  {
    name: 'Sirloin',
    quantity: 5,
  },
  {
    name: 'Ribeye',
    quantity: 9,
  },
  {
    name: 'Beef Shank',
    quantity: 10,
  },
  {
    name: 'Beef Short Ribs',
    quantity: 2,
  },
  {
    name: 'Neck Bones',
    quantity: 3,
  },
  {
    name: 'Chuck Roast',
    quantity: 4,
  },
  {
    name: 'Brisket',
    quantity: 1,
  },
  {
    name: 'Oxtail',
    quantity: 2,
  },
  {
    name: 'Chuck Eye',
    quantity: 1,
  },
  {
    name: 'High-Grade Ground Beef',
    quantity: 2,
  },
  {
    name: 'Standard Ground',
    quantity: 89,
  },
]

// CreateItem: disabled
// update function handles both create and update
function createItem(itemName, itemQuantity) {
  inventory.push({
    name: itemName,
    quantity: itemQuantity,
  })
}

// Read: Display all items and their quantities
function getAllItems() {
  console.log(inventory)
}

// Update: Change the quantity of an item, or add it if not found
function updateItems(itemName, itemQuantity, action = "set") {
  let found = inventory.find(item => item.name === itemName);
  if (found) {
    if (action === "set") {
      found.quantity = itemQuantity;
    } else if (action === "add") {
      found.quantity += itemQuantity;
    } else if (action === "subtract") {
      found.quantity -= itemQuantity;
      if (found.quantity < 0) found.quantity = 0; // avoid negative quantities
    }
  } else {
    inventory.push({
      name: itemName,
      quantity: itemQuantity
    });
  }
}

// Delete: (Disabled)
// Originally intended to remove items when quantity is zero.
// Decided to keep items with zero quantity to track restocking needs.
function deleteItems() {}

console.log(inventory);
updateItems('Brisket', 1);
console.log(inventory);
updateItems('New Cut', 0);
console.log(inventory);
