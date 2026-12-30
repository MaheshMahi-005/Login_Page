const password = document.getElementById("password");
const toggle = document.getElementById("togglePwd");

toggle.addEventListener("click", () => {
  if (password.type == "password") {
    password.type = "text";
    toggle.innerText = "Hide";
  } else {
    password.type = "password";
    toggle.innerText = "Show";
  }
});

const pwd = document.getElementById("password");
const strengthBox = document.getElementById("strengthBox");
const strengthLevel = document.getElementById("level");

pwd.addEventListener("input", () => {
  const value = pwd.value;

  // Show strength box only when typing
  if (value.length > 0) {
    strengthBox.classList.add("show");
  } else {
    strengthBox.classList.remove("show");
    strengthLevel.textContent = "";
    strengthLevel.className = "";
    return;
  }

  // Strength logic
  if (value.length < 6) {
    strengthLevel.textContent = "Weak";
    strengthLevel.className = "weak";
  } else if (/[A-Z]/.test(value) && /[0-9]/.test(value)) {
    strengthLevel.textContent = "Strong";
    strengthLevel.className = "strong";
  } else {
    strengthLevel.textContent = "Medium";
    strengthLevel.className = "medium";
  }
});
