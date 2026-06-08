const contactForm = document.getElementById("contactForm");
const contactMsg  = document.getElementById("contact-msg");

function showMsg(text, type) {
  contactMsg.textContent = text;
  contactMsg.className   = "form__message " + type;
}

contactForm.addEventListener("submit", function(e) {
  e.preventDefault();

  const name    = document.getElementById("name").value.trim();
  const email   = document.getElementById("contact-email").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !message) {
    showMsg("Please fill in all required fields.", "error");
    return;
  }

  if (!emailPattern.test(email)) {
    showMsg("Please enter a valid email address.", "error");
    return;
  }

  showMsg("Thank you! Your message has been sent 🌸", "success");
  contactForm.reset();
});