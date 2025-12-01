function calculateRisk() {
  const industry = document.getElementById("industry").value;
  const size = document.getElementById("size").value;
  const ai = document.getElementById("ai").value;
  const training = document.getElementById("training").value;
  const cloud = document.getElementById("cloud").value;
  const outsourcing = document.getElementById("outsourcing").value;
  const securityTeam = document.getElementById("securityTeam").value;
  const riskOutput = document.getElementById("risk");

  // Ensure all inputs are selected
  if (!industry || !size || !ai || !training || !cloud || !outsourcing || !securityTeam) {
    riskOutput.textContent = "";
    return;
  }

  // Weighted risk factors (higher = more risk)
  let baseRisk = 0;

  // Industry risk (weights: 0–30%)
  const industryWeights = {
    finance: 0.8,
    healthcare: 0.7,
    manufacturing: 0.6,
    education: 0.5,
    retail: 0.5,
    other: 0.4
  };
  baseRisk += (industryWeights[industry] || 0.4) * 30;

  // Company size (weights: 0–15%)
  if (size === "small") baseRisk += 0.8 * 15;
  else if (size === "medium") baseRisk += 0.6 * 15;
  else if (size === "large") baseRisk += 0.4 * 15;

  // Use of AI systems (0–10%)
  baseRisk += (ai === "yes" ? 0.7 : 0.4) * 10;

  // Cybersecurity training (0–15%)
  baseRisk += (training === "no" ? 0.9 : 0.3) * 15;

  // Cloud use (0–10%)
  baseRisk += (cloud === "yes" ? 0.6 : 0.4) * 10;

  // Outsourcing IT (0–10%)
  baseRisk += (outsourcing === "yes" ? 0.7 : 0.4) * 10;

  // Security team presence (0–10%)
  baseRisk += (securityTeam === "yes" ? 0.3 : 0.8) * 10;

  const minPossibleRisk = 37.5;
const maxPossibleRisk = 77.5;
const riskScore = Math.round(30 + ((baseRisk - minPossibleRisk) / (maxPossibleRisk - minPossibleRisk)) * 70);
  // Determine level
  let level = "";
  if (riskScore < 30) level = "Low";
  else if (riskScore < 55) level = "Moderate";
  else if (riskScore < 75) level = "High";
  else level = "Critical";

  // Output results
  riskOutput.innerHTML = `
    <em style="font-size: 2rem;"><strong>Cyber Risk Score:</strong> ${riskScore}/100<br>
    <strong>Risk Level:</strong> ${level}</em>
  `;
}

/* ==============================
   CART MANAGEMENT FUNCTIONS
   ============================== */

// Add to Cart
function addToCart(name, price) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const existingItem = cart.find(item => item.name === name);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ name, price, quantity: 1 });
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  alert(`${name} added to cart!`);
}

// Display Cart
function displayCart() {
  const cartList = document.getElementById('cart-items');
  const totalDisplay = document.getElementById('total');
  let cart = JSON.parse(localStorage.getItem('cart')) || [];

  if (!cartList) return; // Only runs on cart page

  cartList.innerHTML = '';
  let total = 0;

  if (cart.length === 0) {
    cartList.innerHTML = '<li>Your cart is empty.</li>';
    totalDisplay.textContent = '';
    return;
  }

  cart.forEach((item, index) => {
    const li = document.createElement('li');
    li.innerHTML = `
      ${item.name} - $${item.price} × ${item.quantity}
      <button onclick="removeFromCart(${index})">Remove</button>
    `;
    cartList.appendChild(li);
    total += item.price * item.quantity;
  });

  totalDisplay.textContent = `Total: $${total.toFixed(2)}`;
}

// Remove Item
function removeFromCart(index) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart.splice(index, 1);
  localStorage.setItem('cart', JSON.stringify(cart));
  displayCart();
}

// Clear Cart
function clearCart() {
  localStorage.removeItem('cart');
  displayCart();
}

// Run displayCart() automatically if on cart page
window.onload = displayCart;
