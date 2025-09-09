// ===============================
// 1. Light/Dark Mode Toggle
// ===============================
// Purpose: Allow the user to switch between light and dark mode
// by toggling a CSS class on the <body> element.
// The button text also updates to show the current mode.
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  // Toggle dark-mode class on the <body>
  document.body.classList.toggle("dark-mode");

  // Update button text depending on mode
  if (document.body.classList.contains("dark-mode")) {
    themeToggle.textContent = "Switch to Light Mode";
  } else {
    themeToggle.textContent = "Switch to Dark Mode";
  }
});


// ===============================
// 2. Counter Feature
// ===============================
// Purpose: Create a simple counter with three buttons:
// Increase, Decrease, and Reset. Updates the count value
// displayed on the page without reloading.
let count = 0; // initial value of counter
const counterValue = document.getElementById("counterValue");

// Increase button
document.getElementById("increaseBtn").addEventListener("click", () => {
  count++; // add 1
  counterValue.textContent = count; // update display
});

// Decrease button
document.getElementById("decreaseBtn").addEventListener("click", () => {
  count--; // subtract 1
  counterValue.textContent = count; // update display
});

// Reset button
document.getElementById("resetBtn").addEventListener("click", () => {
  count = 0; // reset back to 0
  counterValue.textContent = count; // update display
});


// ===============================
// 3. FAQ Collapsible Section
// ===============================
// Purpose: Make FAQ answers collapsible.
// When a question is clicked, its corresponding answer
// toggles between hidden and visible.
const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(question => {
  question.addEventListener("click", () => {
    // Get the next sibling (the answer <p>)
    const answer = question.nextElementSibling;

    // Toggle visibility
    answer.style.display = answer.style.display === "block" ? "none" : "block";
  });
});


// ===============================
// 4. Form Validation
// ===============================
// Purpose: Validate a signup form with Name, Email, and Password.
// Validation runs when the user submits the form. If fields are invalid,
// error messages appear and the form is not submitted.
// Uses regex for email validation.
const form = document.getElementById("signupForm");

form.addEventListener("submit", (e) => {
  e.preventDefault(); // Stop form from submitting normally

  let valid = true; // flag to track if all fields are valid

  // === Validate Name ===
  const name = document.getElementById("name").value.trim();
  if (name.length < 3) {
    valid = false;
    document.getElementById("nameError").textContent =
      "Name must be at least 3 characters.";
  } else {
    document.getElementById("nameError").textContent = "";
  }

  // === Validate Email ===
  const email = document.getElementById("email").value.trim();
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/; // simple regex pattern
  if (!email.match(emailPattern)) {
    valid = false;
    document.getElementById("emailError").textContent = "Enter a valid email.";
  } else {
    document.getElementById("emailError").textContent = "";
  }

  // === Validate Password ===
  const password = document.getElementById("password").value;
  if (password.length < 6) {
    valid = false;
    document.getElementById("passwordError").textContent =
      "Password must be at least 6 characters.";
  } else {
    document.getElementById("passwordError").textContent = "";
  }

  // === Final feedback message ===
  if (valid) {
    document.getElementById("formMessage").textContent =
      "✅ Form submitted successfully!";
    form.reset(); // clear input fields
  } else {
    document.getElementById("formMessage").textContent =
      "❌ Please fix errors and try again.";
  }
});
