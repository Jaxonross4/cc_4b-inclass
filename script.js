// Generate the products 

const products = [
  { sku: "C001", name: "Brake Pads",   category: "auto",       price: 49.99, inventory: 7 },
  { sku: "F101", name: "Cheddar Cheese", category: "groceries", price: 4.79,  inventory: 15 },
  { sku: "H202", name: "Dish Soap",    category: "household",  price: 3.25,  inventory: 12 },
  { sku: "A305", name: "Hoodie",       category: "apparel",    price: 29.99, inventory: 6 },
  { sku: "E777", name: "Bluetooth Speaker", category: "electronics", price: 59.5, inventory: 5 },
];

// Create the discounts

for (const p of products) {
  let disc = 0;
  switch (p.category) {
    case "electronics": disc = 0.20; break;
    case "apparel":     disc = 0.15; break;
    case "groceries":
    case "household":   disc = 0.10; break;
    default:            disc = 0.00;
  }
  p.promoPrice = +(p.price * (1 - disc)).toFixed(2);
}

// Customer type adjustment 

const customerTypes = ["regular", "student", "senior"];

function applyCustomerTypeDiscount(subtotal, customerType) {
  let discPct = 0;
  if (customerType === "student") discPct = 0.05;
  else if (customerType === "senior") discPct = 0.07;
  // regular customers get 0%
  return +(subtotal * discPct).toFixed(2);
}

