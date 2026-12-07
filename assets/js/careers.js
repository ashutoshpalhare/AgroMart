document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("careerApplicationForm");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    if (window.BAMWhatsApp) {
      window.BAMWhatsApp.openForm(form, "Career enquiry");
    } else {
      window.alert("WhatsApp enquiry helper could not be loaded. No information has been sent.");
    }
  });
});
