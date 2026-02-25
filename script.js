const form = document.getElementById("signupForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const dobInput = document.getElementById("dob");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const termsInput = document.getElementById("terms");

const strengthBar = document.querySelector(".strength");
const togglePassword = document.querySelector(".toggle-password");
const toggleConfirm = document.querySelector(".toggle-confirm");

form.addEventListener("submit", function (e) {
    e.preventDefault();
    clearErrors();

    let isValid =
        validateName() &
        validateEmail() &
        validatePhone() &
        validateDOB() &
        validatePassword() &
        validateConfirmPassword() &
        validateTerms();

    if (isValid) {
        showSuccess();
        form.reset();
        strengthBar.style.width = "0";
    }
});

// ================= VALIDATIONS =================

function validateName() {
    if (nameInput.value.trim().length < 3) {
        showError(nameInput, "Name must be at least 3 characters");
        return false;
    }
    return true;
}

function validateEmail() {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!pattern.test(emailInput.value.trim())) {
        showError(emailInput, "Enter valid email");
        return false;
    }
    return true;
}

function validatePhone() {
    const pattern = /^[0-9]{10}$/;
    if (!pattern.test(phoneInput.value.trim())) {
        showError(phoneInput, "Enter valid 10-digit number");
        return false;
    }
    return true;
}

function validateDOB() {
    const dob = new Date(dobInput.value);
    const today = new Date();
    const age = today.getFullYear() - dob.getFullYear();

    if (!dobInput.value || age < 18) {
        showError(dobInput, "You must be at least 18 years old");
        return false;
    }
    return true;
}

function validatePassword() {
    if (passwordInput.value.length < 6) {
        showError(passwordInput, "Password must be 6+ characters");
        return false;
    }
    return true;
}

function validateConfirmPassword() {
    if (passwordInput.value !== confirmPasswordInput.value) {
        showError(confirmPasswordInput, "Passwords do not match");
        return false;
    }
    return true;
}

function validateTerms() {
    if (!termsInput.checked) {
        showError(termsInput, "Accept Terms & Conditions");
        return false;
    }
    return true;
}

// ================= UI =================

function showError(input, message) {
    const error = input.parentElement.querySelector(".error");
    error.textContent = message;
    input.classList.add("is-invalid");
}

function clearErrors() {
    document.querySelectorAll(".error").forEach(el => el.textContent = "");
    document.querySelectorAll(".form-control").forEach(el => el.classList.remove("is-invalid"));
}

function showSuccess() {
    const success = document.createElement("div");
    success.className = "alert alert-success mt-3 text-center";
    success.textContent = "Account Created Successfully 🚀";
    form.appendChild(success);

    setTimeout(() => success.remove(), 3000);
}

// ================= PASSWORD STRENGTH =================

passwordInput.addEventListener("input", function () {
    const value = passwordInput.value;
    let strength = 0;

    if (value.length >= 6) strength++;
    if (/[A-Z]/.test(value)) strength++;
    if (/[0-9]/.test(value)) strength++;
    if (/[@$!%*?&]/.test(value)) strength++;

    strengthBar.style.width = (strength * 25) + "%";

    const colors = ["red", "orange", "yellowgreen", "green"];
    strengthBar.style.background = colors[strength - 1] || "transparent";
});

// ================= SHOW/HIDE PASSWORD =================

togglePassword.addEventListener("click", function () {
    passwordInput.type =
        passwordInput.type === "password" ? "text" : "password";
});

toggleConfirm.addEventListener("click", function () {
    confirmPasswordInput.type =
        confirmPasswordInput.type === "password" ? "text" : "password";
});