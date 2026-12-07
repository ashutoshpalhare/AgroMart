document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("careerApplicationForm");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    window.alert(
      "Your details are valid, but career application submission is not connected yet. No application has been sent."
    );
  });
});
