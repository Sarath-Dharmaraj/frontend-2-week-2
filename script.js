const form = document.getElementById("signup-form");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const emailMsg = document.getElementById("email-error");
const passwordMsg = document.getElementById("pass-error");
const successMsg = document.getElementById("success");

let isEmailValid = false;
let isPasswordValid = false;

function updateSuccessMessage() {
  if (isEmailValid && isPasswordValid) {
    successMsg.style.display = "block";
  } else {
    successMsg.style.display = "none";
  }
}

function validateEmail() {
  const email = emailInput.value.trim();
  isEmailValid = email.length > 3 && email.includes("@") && email.includes(".");

  emailMsg.style.display = isEmailValid ? "none" : "block";
  updateSuccessMessage();
}

function validatePassword() {
  const password = passwordInput.value;
  isPasswordValid = password.length > 8;

  passwordMsg.style.display = isPasswordValid ? "none" : "block";
  updateSuccessMessage();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  validateEmail();
  validatePassword();
    console.log(isEmailValid, isPasswordValid)
  if (!isEmailValid || !isPasswordValid) return;

  const isConfirmed = confirm("Are you sure you want to submit?");

  if (isConfirmed) {
    alert("successful signup!");
  } else {
    emailInput.value = "";
    passwordInput.value = "";
    window.location.reload();
  }
});