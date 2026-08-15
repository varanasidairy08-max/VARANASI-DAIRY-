/*
  EDIT ONLY THE VALUES BELOW.
  Replace the placeholders with your farm details.
*/
const FARM = {
  name: "VARANASI DAIRY",
  phone: "+917036403056",
  whatsapp: "917036403056",
  upiId: "9000913956@ybl",
  address: "Inajpur (V), in front of S.S School, Abdullapurmet (M), Hyderabad, 501510",
  deliveryAreas: "Injapur, Hayathnagar, Vanasthalipuram, B.N. Reddy, L.B. Nagar",
  deliveryCharges: "No delivery charges",
  googleFormUrl: "https://forms.gle/7n5NcpdxsQ4D64Vo9",
  qrImage: "payment-qr.png"
};

document.querySelectorAll("[data-farm-name]").forEach(el => el.textContent = FARM.name);
document.querySelectorAll("[data-upi-id]").forEach(el => el.textContent = FARM.upiId);
document.querySelectorAll("[data-address]").forEach(el => el.textContent = FARM.address);
document.querySelectorAll("[data-delivery-areas]").forEach(el => el.textContent = FARM.deliveryAreas);

const navToggle = document.getElementById("nav-toggle");
document.querySelectorAll(".nav-links-wrap a").forEach(el => {
  el.addEventListener("click", () => { if (navToggle) navToggle.checked = false; });
});

const formContainer = document.getElementById("google-form-container");
const formLink = document.querySelector("[data-form-link]");
if (formContainer && formLink) {
  if (FARM.googleFormUrl && !FARM.googleFormUrl.includes("YOUR_FORM_ID")) {
    formLink.href = FARM.googleFormUrl;
    formContainer.innerHTML = `
      <a class="btn btn-dark form-open-btn" href="${FARM.googleFormUrl}" target="_blank" rel="noopener">Open Order Form ↗</a>
      <p class="form-hint">If the form doesn't appear below, use the button above — it always works.</p>
      <iframe
        src="${FARM.googleFormUrl}?embedded=true"
        title="Order Form"
        style="width:100%;height:560px;border:0;border-radius:14px;background:#fff;margin-top:14px"
        loading="lazy">
      </iframe>`;
  } else {
    formLink.href = "#";
    formLink.addEventListener("click", e => {
      e.preventDefault();
      alert("Please add your Google Form URL in script.js.");
    });
  }
}

const qr = document.querySelector(".qr-placeholder");
if (qr && FARM.qrImage) {
  qr.innerHTML = `<img src="${FARM.qrImage}" alt="Payment QR code" style="width:100%;height:100%;object-fit:contain">`;
  qr.style.background = "#fff";
}

const phoneLink = document.querySelector("[data-phone-link]");
if (phoneLink) {
  phoneLink.href = `tel:${FARM.phone}`;
}

document.querySelectorAll("[data-whatsapp-link]").forEach(el => {
  el.href = `https://wa.me/${FARM.whatsapp}?text=${encodeURIComponent("Hello! I would like to order fresh dairy products.")}`;
});

const copyBtn = document.getElementById("copy-upi");
if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(FARM.upiId);
      copyBtn.textContent = "Copied!";
      setTimeout(() => copyBtn.textContent = "Copy", 1500);
    } catch {
      alert(`UPI ID: ${FARM.upiId}`);
    }
  });
}

const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
