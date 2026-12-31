
// Lab 49: Product Inventory

const product = {
    name: "Laptop",
    price: 55000,
    stock: 10
};

console.log("Product Name:", product.name);
console.log("Price:", product.price);
console.log("Available Stock:", product.stock);

if (product.stock > 0) {
    console.log("Product is in stock.");
} else {
    console.log("Product is out of stock.");
}

product.stock = 15;

console.log("Updated Product Details:", product);
