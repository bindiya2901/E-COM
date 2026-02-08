// Service Worker
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js");
}

// Cart logic
const cart = document.getElementById("cart");
const cartItems = document.getElementById("cartItems");
const emptyText = document.getElementById("emptyCart");
const cartCount = document.getElementById("cartCount");

let cartData = JSON.parse(localStorage.getItem("cart")) || [];
updateCartUI();

// Add to cart
document.querySelectorAll(".add-to-cart").forEach(btn => {
  btn.onclick = () => {
    const name = btn.parentElement.querySelector("h3").innerText;
    cartData.push(name);
    localStorage.setItem("cart", JSON.stringify(cartData));
    updateCartUI();
    cart.classList.add("active");
    btn.innerText = "✔ Added";
    btn.disabled = true;
  };
});

// Open / Close cart
document.getElementById("openCart").onclick = () => {
  cart.classList.add("active");
  gsap.fromTo(cart,{x:320},{x:0,duration:0.5});
};

document.getElementById("closeCart").onclick = () => {
  gsap.to(cart,{x:320,duration:0.4,onComplete:()=>cart.classList.remove("active")});
};

// Remove item
function removeItem(index) {
  cartData.splice(index,1);
  localStorage.setItem("cart",JSON.stringify(cartData));
  updateCartUI();
}

// Update UI
function updateCartUI() {
  cartItems.innerHTML="";
  cartCount.innerText=cartData.length;

  if(cartData.length===0){
    emptyText.style.display="block";
    return;
  }
  emptyText.style.display="none";

  cartData.forEach((item,i)=>{
    const li=document.createElement("li");
    li.innerHTML=`${item} <button onclick="removeItem(${i})">❌</button>`;
    cartItems.appendChild(li);
  });
}

// Checkout
document.getElementById("checkoutBtn").onclick = () => {
  showOrderSummary();
  if(Notification.permission==="granted"){
    new Notification("CodTech Store",{body:"Order placed successfully 🚀"});
  } else {
    Notification.requestPermission();
  }
};

// Order Summary
const modal=document.getElementById("orderModal");
const orderList=document.getElementById("orderList");

function showOrderSummary(){
  orderList.innerHTML="";
  cartData.forEach(i=>{
    const li=document.createElement("li");
    li.innerText=i;
    orderList.appendChild(li);
  });
  modal.style.display="flex";
  cartData=[];
  localStorage.clear();
  updateCartUI();
}

document.getElementById("closeModal").onclick=()=>{
  modal.style.display="none";
  cart.classList.remove("active");
};
