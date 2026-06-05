const form = document.getElementById("contact-form");
const statusDiv = document.getElementById("form-status");
const submitBtn = document.getElementById("submit-btn");

form.addEventListener("submit", function(event) {
  event.preventDefault();
  
  const data = new FormData(event.target);
  
  submitBtn.disabled = true;
  submitBtn.innerHTML = 'Sending... <div class="spinner-border spinner-border-sm" role="status"></div>';

  statusDiv.classList.add("d-none");
  statusDiv.classList.remove("alert-success", "alert-danger");

  fetch(form.action, {
    method: form.method,
    body: data,
    headers: {
        'Accept': 'application/json'
    }
  }).then(response => {
    if (response.ok) {
      statusDiv.innerHTML = "Thank you! Your message has been sent successfully.";
      statusDiv.classList.remove("d-none");
      statusDiv.classList.add("alert-success");
      form.reset();
    } else {
      response.json().then(data => {
        if (Object.hasOwn(data, 'errors')) {
          statusDiv.innerHTML = data["errors"].map(error => error["message"]).join(", ");
        } else {
          statusDiv.innerHTML = "Oops! There was a problem submitting your form.";
        }
        statusDiv.classList.remove("d-none");
        statusDiv.classList.add("alert-danger");
      })
    }
    submitBtn.disabled = false;
    submitBtn.innerHTML = 'Send Message <i class="fa-solid fa-paper-plane"></i>';
  }).catch(error => {
    statusDiv.innerHTML = "Oops! There was a network error. Please try again.";
    statusDiv.classList.remove("d-none");
    statusDiv.classList.add("alert-danger");
    
    submitBtn.disabled = false;
    submitBtn.innerHTML = 'Send Message <i class="fa-solid fa-paper-plane"></i>';
  });
});