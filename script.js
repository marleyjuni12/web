// Scroll animation for reveal
window.addEventListener("scroll", () => {
  document.querySelectorAll(".reveal").forEach((el) => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      el.classList.add("visible");
    }
  });
});

// Contact form validation
document.getElementById("contact-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const message = document.getElementById("message");
  const status = document.getElementById("form-status");

  if (name.value && email.value && message.value) {
    status.textContent = "Message sent successfully!";
    status.style.color = "#0ef";
    this.reset();
  } else {
    status.textContent = "Please fill in all fields.";
    status.style.color = "red";
  }
});
