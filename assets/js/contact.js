document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactEnquiryForm");
  const status = document.getElementById("contactFormStatus");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    if (window.BAMWhatsApp) {
      window.BAMWhatsApp.openForm(form, "Website contact enquiry");
    } else if (status) {
      status.textContent = "WhatsApp enquiry helper could not be loaded. No information has been sent.";
      status.setAttribute("role", "status");
    }
  });
});
