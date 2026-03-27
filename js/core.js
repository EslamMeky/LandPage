function toggleMenu() {
  const drawer = document.getElementById("mobileDrawer");
  const overlay = document.getElementById("drawerOverlay");

  drawer.classList.toggle("active");
  overlay.classList.toggle("active");

  if (drawer.classList.contains("active")) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "auto";
  }
}

const glow = document.querySelector(".glow");
window.addEventListener("mousemove", (e) => {
  const x = e.clientX;
  const y = e.clientY;
  glow.style.transform = `translate(${x / 20}px, ${y / 20}px)`;
});

document
  .getElementById("whatsappForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("userName").value;
    const email = document.getElementById("userEmail").value;
    const subject = document.getElementById("userSubject").value;
    const message = document.getElementById("userMessage").value;
    const phoneNumber = "201002337574";

    const whatsappMessage =
      `*-- [ 🚀 NEW PORTFOLIO INBOUND ] --*%0A%0A` +
      `*👤 Sender:* ${name}%0A` +
      `*📧 Email:* ${email}%0A` +
      `*📌 Subject:* ${subject}%0A%0A` +
      `*📝 Message Body:*%0A${message}%0A%0A` +
      `*-- [ END OF PAYLOAD ] --*`;

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${whatsappMessage}`;

    this.reset();

    showToast("Payload Processed. Redirecting to WhatsApp...");

    setTimeout(() => {
      window.open(whatsappUrl, "_blank");
    }, 1200);
  });

function showToast(message) {
  const toast = document.getElementById("toast");
  const toastMsg = document.getElementById("toast-msg");

  toastMsg.innerText = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 4000);
}
