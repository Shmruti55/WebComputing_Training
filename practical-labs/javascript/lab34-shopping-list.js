
// Lab 34: Shopping List

const shoppingList = ["Rice", "Milk", "Bread", "Apples", "Sugar"];

shoppingList.push("Oil");
shoppingList.unshift("Wheat");

console.log("After Adding Items:", shoppingList);

shoppingList.pop();
shoppingList.shift();

console.log("After Removing Items:", shoppingList);
console.log("Contains Milk:", shoppingList.includes("Milk"));
console.log("Final Shopping List:", shoppingList);
console.log("Total Items:", shoppingList.length);
