let cart = [];

function addToCart(productName, price) {
  const existingItem = cart.find(item => item.name === productName);
  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ name: productName, price, quantity: 1 });
  }
  updateCartDisplay();
}

function removeFromCart(productName) {
  cart = cart.filter(item => item.name !== productName);
  updateCartDisplay();
}

function updateCartDisplay() {
  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${item.name} - ₦${item.price} x ${item.quantity} = ₦${item.price * item.quantity}
      <button class="remove-btn" onclick="removeFromCart('${item.name}')">Remove</button>
    `;
    cartItems.appendChild(li);
    total += item.price * item.quantity;
  });

  cartTotal.textContent = `Total: ₦${total}`;
}

function goToCheckout() {
    document.getElementById("checkout-form").style.display = "block";
  }
 
  
function submitOrder(e) {
    e.preventDefault();
  
    const name = document.getElementById("fullname").value;
    const phone = document.getElementById("userphone").value;
    const address = document.getElementById("address").value;
  
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
  
    let message = `Hello Garri Villa! 🍲\n\nI'd like to place an order:\n\n`;
  
    cart.forEach(item => {
      message += `• ${item.name} (₦${item.price} x ${item.quantity}) = ₦${item.price * item.quantity}\n`;
    });
  
    let total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  
    message += `\nTotal: ₦${total}\n\nCustomer Details:\n👤 ${name}\n📞 ${phone}\n🏠 ${address}`;
  
    const encodedMessage = encodeURIComponent(message);
  
    // Replace with YOUR WhatsApp number (with country code)
    const whatsappNumber = "+2349039335441"; // Example: Nigeria format
  
    const whatsappURL = `https://wa.me/${2349039335441}?text=${encodedMessage}`;
    window.open(whatsappURL, "_blank");
  }