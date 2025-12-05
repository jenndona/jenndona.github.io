document.addEventListener("DOMContentLoaded", () => {
  setupReadMoreToggle();
  setupContactFormValidation();
});

function setupReadMoreToggle() {
  const btn = document.querySelector(".js-toggle-more");
  if (!btn) return;

  const shortText = document.querySelector(".short-text");
  const longText = document.querySelector(".long-text");

  btn.addEventListener("click", () => {
    const isHidden = longText.classList.contains("hidden");

    if (isHidden) {
      longText.classList.remove("hidden");
      shortText.classList.add("hidden");
      btn.textContent = "Read less";
    } else {
      longText.classList.add("hidden");
      shortText.classList.remove("hidden");
      btn.textContent = "Read more";
    }
  });
}

function setupContactFormValidation() {
  const form = document.querySelector("#contact-form");
  if (!form) return;

  const nameInput = form.querySelector("#name");
  const emailInput = form.querySelector("#email");
  const messageInput = form.querySelector("#message");
  const successMessage = document.querySelector("#form-success");

  form.addEventListener("submit", (event) => {
    let isValid = true;

    clearErrors();

    // Name
    if (!nameInput.value.trim()) {
      showError("name", "Name is required.");
      nameInput.classList.add("error");
      isValid = false;
    }

    // Email
    const emailValue = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailValue) {
      showError("email", "Email is required.");
      emailInput.classList.add("error");
      isValid = false;
    } else if (!emailPattern.test(emailValue)) {
      showError("email", "Please enter a valid email address.");
      emailInput.classList.add("error");
      isValid = false;
    }

    // Message
    if (!messageInput.value.trim()) {
      showError("message", "Message is required.");
      messageInput.classList.add("error");
      isValid = false;
    }

    if (!isValid) {
      event.preventDefault();
      if (successMessage) {
        successMessage.classList.add("hidden");
      }
      return;
    }

    // Simulación de envío correcto (como no hay backend)
    event.preventDefault();
    form.reset();
    clearErrors();
    nameInput.classList.remove("error");
    emailInput.classList.remove("error");
    messageInput.classList.remove("error");
    if (successMessage) {
      successMessage.classList.remove("hidden");
    }
  });
}

function showError(fieldName, message) {
  const errorEl = document.querySelector(`.error-message[data-for="${fieldName}"]`);
  if (errorEl) {
    errorEl.textContent = message;
  }
}

function clearErrors() {
  const errorMessages = document.querySelectorAll(".error-message");
  errorMessages.forEach((el) => (el.textContent = ""));

  const errorInputs = document.querySelectorAll("input.error, textarea.error");
  errorInputs.forEach((input) => input.classList.remove("error"));
}
