document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactEnquiryForm");
  const status = document.getElementById("contactFormStatus");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    if (status) {
      status.textContent =
        "Your details are valid, but enquiry submission is not connected yet. No message has been sent.";
      status.setAttribute("role", "status");
      status.setAttribute("aria-live", "polite");
    } else {
      window.alert(
        "Your details are valid, but enquiry submission is not connected yet. No message has been sent."
      );
    }
  });
});
