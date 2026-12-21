// "Choose plan" buttons select that plan in the order form
document.querySelectorAll("[data-plan]").forEach((link) => {
  link.addEventListener("click", () => {
    document.getElementById("plan").value = link.dataset.plan;
  });
});

// Color tabs also set the color in the order form
const colors = { "c-rose": "Rose", "c-mint": "Mint", "c-lilac": "Lilac" };
document.querySelectorAll("input[name='color'][type='radio']").forEach((radio) => {
  radio.addEventListener("change", () => {
    document.getElementById("color").value = colors[radio.id];
  });
});

// Send both forms to Netlify
document.querySelectorAll(".site-form").forEach((form) => {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const status = form.querySelector(".form-status");
    const button = form.querySelector("button[type=submit]");
    status.textContent = "Sending...";
    button.disabled = true;
    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString()
      });
      if (!response.ok) throw new Error("Send failed");
      status.textContent = "Thank you! Your details have been sent.";
      form.reset();
    } catch (error) {
      status.textContent = "Could not send. Please try again.";
    } finally {
      button.disabled = false;
    }
  });
});
