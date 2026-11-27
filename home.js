document.getElementById("year").textContent = new Date().getFullYear();

const inquiryForm = document.getElementById("inquiryForm");
inquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  document.getElementById("inquiryStatus").textContent =
    "Inquiry preview complete. No message was sent.";
});
