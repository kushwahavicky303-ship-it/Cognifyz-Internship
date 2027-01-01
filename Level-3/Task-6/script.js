const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");

const fields = {
  fullName: {
    input: document.querySelector("#fullName"),
    error: document.querySelector("#nameError"),
    validate: (value) => value.trim().length >= 2 ? "" : "Please enter at least 2 characters."
  },
  email: {
    input: document.querySelector("#email"),
    error: document.querySelector("#emailError"),
    validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? "" : "Enter a valid email address."
  },
  topic: {
    input: document.querySelector("#topic"),
    error: document.querySelector("#topicError"),
    validate: (value) => value ? "" : "Please choose a topic."
  },
  message: {
    input: document.querySelector("#message"),
    error: document.querySelector("#messageError"),
    validate: (value) => value.trim().length >= 10 ? "" : "Your message must be at least 10 characters."
  }
};

function validateField(field) {
  const message = field.validate(field.input.value);
  field.error.textContent = message;
  field.input.setAttribute("aria-invalid", String(Boolean(message)));
  return !message;
}

Object.values(fields).forEach((field) => {
  field.input.addEventListener("blur", () => validateField(field));
  field.input.addEventListener("input", () => {
    if (field.input.getAttribute("aria-invalid") === "true") validateField(field);
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const isValid = Object.values(fields).map(validateField).every(Boolean);
  formStatus.classList.toggle("error-text", !isValid);

  if (!isValid) {
    formStatus.textContent = "Please correct the highlighted fields and try again.";
    const firstInvalid = Object.values(fields).find((field) => field.input.getAttribute("aria-invalid") === "true");
    firstInvalid?.input.focus();
    return;
  }

  formStatus.textContent = "Form validated successfully. This demo does not send data to a server.";
  contactForm.reset();
  Object.values(fields).forEach((field) => {
    field.error.textContent = "";
    field.input.removeAttribute("aria-invalid");
  });
});
