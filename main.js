// Câu 1
function Product(id, name, price, quantity, category, isAvailable) {
  this.id = id;
  this.name = name;
  this.price = price;
  this.quantity = quantity;
  this.category = category;
  this.isAvailable = isAvailable;
}

// Câu 2
const products = [
  new Product(1, "iPhone 15", 26000000, 5, "Phone", true),
  new Product(2, "MacBook Air", 32000000, 3, "Laptop", true),
  new Product(3, "AirPods Pro", 5500000, 0, "Accessories", false),
  new Product(4, "Apple Watch", 12000000, 7, "Accessories", true),
  new Product(5, "Samsung S24", 23000000, 10, "Phone", true),
  new Product(6, "Logitech Mouse", 800000, 15, "Accessories", true),
];

// Câu 3
const productNamePrice = products.map(p => ({
  name: p.name,
  price: p.price,
}));

// Câu 4
const inStockProducts = products.filter(p => p.quantity > 0);

// Câu 5
const hasOver30M = products.some(p => p.price > 30000000);

// Câu 6
const accessories = products.filter(p => p.category === "Accessories");
const allAccessoriesAvailable = accessories.every(p => p.isAvailable === true);

// Câu 7
const totalInventoryValue = products.reduce(
  (total, p) => total + p.price * p.quantity,
  0
);

// Câu 8
for (const p of products) {
  const status = p.isAvailable ? "Đang bán" : "Ngừng bán";
  console.log(`${p.name} - ${p.category} - ${status}`);
}

// Câu 9
const sampleProduct = products[0];
for (const key in sampleProduct) {
  console.log(key, ":", sampleProduct[key]);
}

// Câu 10
const sellingAndInStockNames = products
  .filter(p => p.isAvailable && p.quantity > 0)
  .map(p => p.name);

console.log("Câu 3:", productNamePrice);
console.log("Câu 4:", inStockProducts);
console.log("Câu 5:", hasOver30M);
console.log("Câu 6:", allAccessoriesAvailable);
console.log("Câu 7:", totalInventoryValue);
console.log("Câu 10:", sellingAndInStockNames);
