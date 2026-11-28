// IMPORTANT: Replace the example details below before publishing.
const SHOP_CONFIG = {
  whatsappNumber: "91XXXXXXXXXX", // Example format: 919876543210 (country code + number, no + or spaces)
  address: "Add your full shop address, Shillong",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Shillong",
  phoneDisplay: "Add your phone number",
  openingHours: "Add your opening hours"
};

function whatsappLink(message) {
  return `https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

document.getElementById("main-whatsapp").href = whatsappLink(
  "Hello Shillong Gift Centre! I'd like to know more about your gifts and products."
);
document.getElementById("floating-whatsapp").href = whatsappLink(
  "Hello! I'd like to enquire about a product."
);
document.querySelectorAll(".order-link").forEach(link => {
  link.href = whatsappLink(`Hello Shillong Gift Centre! I'm interested in ${link.dataset.product}. Please share more details.`);
  link.target = "_blank";
  link.rel = "noopener";
});

document.getElementById("store-address").textContent = SHOP_CONFIG.address;
document.getElementById("store-phone").textContent = SHOP_CONFIG.phoneDisplay;
document.getElementById("map-link").href = SHOP_CONFIG.mapUrl;
document.querySelector(".contact-details > div:nth-child(2) b").textContent = SHOP_CONFIG.openingHours;
document.getElementById("year").textContent = new Date().getFullYear();

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(isOpen));
  toggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));
