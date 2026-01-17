document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault(); // stop page refresh

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();
  let alertBox = document.getElementById("alert");

  if (name === "" || email === "" || message === "") {
    alertBox.style.display = "block";
    alertBox.className = "error";
    alertBox.innerHTML = "⚠️ Something empty. Please fill in all needed.";
  } else {
    alertBox.style.display = "block";
    alertBox.className = "success";
    alertBox.innerHTML = "✅ Thank you! Your message has been received.";

    // Optional: clear fields
    document.getElementById("contactForm").reset();
  }
});

 
