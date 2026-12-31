
// Lab 24: Shopping Bill

const productName = "Notebook";
const productPrice = 250;
const quantity = 5;

const originalAmount = productPrice * quantity;
let discount = 0;

if (originalAmount >= 1000) {
    discount = originalAmount * 0.10;
}

const finalAmount = originalAmount - discount;

console.log("Product:", productName);
console.log("Quantity:", quantity);
console.log("Original Amount: ₹", originalAmount);
console.log("Discount: ₹", discount);
console.log("Final Amount: ₹", finalAmount);
