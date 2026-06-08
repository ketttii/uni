// ფორმა და შეტყობინების ელემენტი
const form      = document.getElementById("loginForm");
const errorText = document.getElementById("error");

// Email-ის შემოწმების regex
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ფუნქცია: შეტყობინების ჩვენება
function showMessage(text, type) {
  errorText.textContent  = text;
  errorText.className    = "form__message " + type;
}

// ფორმის submit ივენთი
form.addEventListener("submit", function(event) {
  event.preventDefault();

  const email    = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  // ვალიდაცია
  if (!email || !password) {
    showMessage("Please fill in all fields.", "error");
    return;
  }

  if (!emailPattern.test(email)) {
    showMessage("Enter a valid email (example: name@email.com).", "error");
    return;
  }

  if (password.length < 8) {
    showMessage("Password must be at least 8 characters long.", "error");
    return;
  }

  // წარმატება
  showMessage("Login successful! Redirecting...", "success");

  setTimeout(() => {
    window.location.href = "home.html";
  }, 800);
});