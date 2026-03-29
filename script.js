const passwordInput = document.getElementById('passwordInput');
const strengthText = document.getElementById('strengthText');
const bar = document.getElementById('bar');
const feedbackList = document.getElementById('feedbackList');
const toggleBtn = document.getElementById('toggleBtn');

// Check strength every time user types
passwordInput.addEventListener('input', checkStrength);

function checkStrength() {
  const password = passwordInput.value;
  const feedback = [];
  let score = 0;

  // Check each condition
  if (password.length === 0) {
    resetResult();
    return;
  }

  if (password.length >= 8) {
    score++;
  } else {
    feedback.push("Add more characters (minimum 8)");
  }

  if (/[A-Z]/.test(password)) {
    score++;
  } else {
    feedback.push("Add at least one uppercase letter (A-Z)");
  }

  if (/[a-z]/.test(password)) {
    score++;
  } else {
    feedback.push("Add at least one lowercase letter (a-z)");
  }

  if (/[0-9]/.test(password)) {
    score++;
  } else {
    feedback.push("Add at least one number (0-9)");
  }

  if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    score++;
  } else {
    feedback.push("Add a special character (!@#$%...)");
  }

  // Update UI based on score
  if (score <= 2) {
    strengthText.textContent = "❌ Weak Password";
    strengthText.style.color = "#f87171";
    bar.style.width = "33%";
    bar.style.background = "#f87171";
  } else if (score <= 4) {
    strengthText.textContent = "⚠️ Medium Password";
    strengthText.style.color = "#fbbf24";
    bar.style.width = "66%";
    bar.style.background = "#fbbf24";
  } else {
    strengthText.textContent = "✅ Strong Password!";
    strengthText.style.color = "#4ade80";
    bar.style.width = "100%";
    bar.style.background = "#4ade80";
    feedback.push("Great password! 🎉");
  }

  // Show feedback
  feedbackList.innerHTML = feedback
    .map(item => `<li>${item}</li>`)
    .join('');
}

function resetResult() {
  strengthText.textContent = "Enter a password to check";
  strengthText.style.color = "#888";
  bar.style.width = "0%";
  feedbackList.innerHTML = '';
}

function toggleVisibility() {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    toggleBtn.textContent = "🙈 Hide";
  } else {
    passwordInput.type = "password";
    toggleBtn.textContent = "👁 Show";
  }
}