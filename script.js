const form = document.getElementById("registrationForm");
const formContainer = document.getElementById("formContainer");
const confirmationView = document.getElementById("confirmationView");
const clearBtn = document.getElementById("clearBtn");
const strengthBars = document.getElementById("strengthBars");
const strengthText = document.getElementById("strengthText");
const passwordRules = document.querySelectorAll(".password-rules li");
const toggleButtons = document.querySelectorAll(".toggle-btn");

const fullNameInput = document.getElementById("fullName");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

const touched = {};

// Validation Functions
function validateFullName(value) {
  const name = value.trim();
  if (!name) return "Full name is required.";
  if (name.length < 2) return "Full name must be at least 2 characters.";
  if (!/^[A-Za-z\s'-]+$/.test(name)) return "Use only letters, spaces, hyphens, or apostrophes.";
  return "";
}

function validateEmail(value) {
  const email = value.trim();
  if (!email) return "Email address is required.";
  if (email.includes("..") || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return "Enter a valid email address (e.g., name@example.com).";
  }
  return "";
}

function validatePhone(value) {
  const phone = value.trim();
  if (!phone) return "Phone number is required.";
  if (!/^\+?[\d\s()-]+$/.test(phone)) return "Use only digits, spaces, dashes, parentheses, or +.";
  const digits = phone.replace(/\D/g, "").length;
  if (digits < 10 || digits > 15) return "Phone number must have 10 to 15 digits.";
  return "";
}

function checkPasswordRules(password) {
  return {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /\d/.test(password),
    special: /[^A-Za-z0-9\s]/.test(password),
  };
}

function getPasswordStrength(password) {
  if (!password) return { level: 0, label: "Not set" };
  const rules = checkPasswordRules(password);
  const score = Object.values(rules).filter(Boolean).length;

  if (password.length < 6 || score <= 2) return { level: 1, label: "Weak" };
  if (score === 3) return { level: 2, label: "Fair" };
  if (score === 4) return { level: 3, label: "Good" };
  return { level: 4, label: password.length >= 12 ? "Very Strong" : "Strong" };
}

function validatePassword(password) {
  if (!password) return "Password is required.";
  const rules = checkPasswordRules(password);
  if (!rules.length || !rules.uppercase || !rules.lowercase || !rules.number || !rules.special) {
    return "Password must meet all requirements above.";
  }
  return "";
}

function validateConfirmPassword(value) {
  if (!value) return "Please confirm your password.";
  if (value !== passwordInput.value) return "Passwords do not match.";
  return "";
}

const validators = {
  fullName: validateFullName,
  email: validateEmail,
  phone: validatePhone,
  password: validatePassword,
  confirmPassword: validateConfirmPassword,
};

// Update UI for a single field
function checkField(input, showError) {
  const name = input.id;
  const group = input.closest(".form-group");
  const errorEl = document.getElementById(name + "Error");
  const error = validators[name](input.value);

  if (!error) {
    group.classList.add("valid");
    group.classList.remove("invalid");
    errorEl.textContent = "";
    return true;
  }

  group.classList.remove("valid");
  if (showError) {
    group.classList.add("invalid");
    errorEl.textContent = error;
  } else {
    group.classList.remove("invalid");
    errorEl.textContent = "";
  }
  return false;
}

// Update password strength meter and checklist
function updatePasswordStrength(password) {
  const rules = checkPasswordRules(password);
  passwordRules.forEach((item) => {
    item.classList.toggle("met", rules[item.dataset.rule]);
  });

  const strength = getPasswordStrength(password);
  strengthBars.dataset.level = strength.level;
  strengthText.textContent = "Strength: " + strength.label;
}

// Attach focus, blur, and input events
const inputs = [fullNameInput, emailInput, phoneInput, passwordInput, confirmPasswordInput];

inputs.forEach((input) => {
  const group = input.closest(".form-group");

  input.addEventListener("focus", () => {
    group.classList.add("focused");
  });

  input.addEventListener("blur", () => {
    group.classList.remove("focused");
    touched[input.id] = true;
    checkField(input, true);
  });

  input.addEventListener("input", () => {
    if (input === passwordInput) {
      updatePasswordStrength(input.value);
      if (touched.confirmPassword || confirmPasswordInput.value) {
        checkField(confirmPasswordInput, true);
      }
    }
    const showNow = touched[input.id] || (input === confirmPasswordInput && input.value.length > 0);
    checkField(input, showNow);
  });
});

// Show / Hide password buttons
toggleButtons.forEach((btn) => {
  btn.addEventListener("mousedown", (e) => e.preventDefault());

  btn.addEventListener("click", () => {
    const target = document.getElementById(btn.dataset.target);
    const show = target.type === "password";
    target.type = show ? "text" : "password";
    btn.textContent = show ? "Hide" : "Show";
  });
});

// Form submit without page reload
form.addEventListener("submit", (e) => {
  e.preventDefault();

  let firstInvalid = null;
  inputs.forEach((input) => {
    touched[input.id] = true;
    const isValid = checkField(input, true);
    if (!isValid && !firstInvalid) firstInvalid = input;
  });

  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }

  formContainer.hidden = true;
  confirmationView.hidden = false;
});

// Clear button
clearBtn.addEventListener("click", () => {
  form.reset();
  inputs.forEach((input) => {
    touched[input.id] = false;
    const group = input.closest(".form-group");
    group.classList.remove("focused", "valid", "invalid");
    document.getElementById(input.id + "Error").textContent = "";
  });

  toggleButtons.forEach((btn) => {
    document.getElementById(btn.dataset.target).type = "password";
    btn.textContent = "Show";
  });

  updatePasswordStrength("");
  fullNameInput.focus();
});
