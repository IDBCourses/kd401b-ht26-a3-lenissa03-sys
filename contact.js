const contactForm = document.querySelector("#contactForm");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.querySelector("#name").value;
  const email = document.querySelector("#email").value;
  const reason = document.querySelector("#reason").value;
  const message = document.querySelector("#message").value;

  const subject = encodeURIComponent(reason);

  const body = encodeURIComponent(
    "Name: " +
      name +
      "\nEmail: " +
      email +
      "\nReason: " +
      reason +
      "\n\nMessage:\n" +
      message,
  );

  window.location.href =
    "mailto:BOUBOULENISSA@ICLOUD.COM?subject=" + subject + "&body=" + body;
});
