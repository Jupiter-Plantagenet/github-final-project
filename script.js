function showPopup(isVisible) {
  const popup = document.getElementById("popup");
  if (!popup) return;

  if (isVisible) {
    popup.classList.add("is-open");
    popup.setAttribute("aria-hidden", "false");
  } else {
    popup.classList.remove("is-open");
    popup.setAttribute("aria-hidden", "true");
  }
}

function addRecommendation({ name, message }) {
  const list = document.getElementById("recommendation-list");
  if (!list) return;

  const wrapper = document.createElement("div");
  wrapper.className = "recommendation";

  const quote = document.createElement("p");
  quote.className = "quote";
  quote.textContent = `“${message}”`;

  const byline = document.createElement("span");
  byline.className = "byline";
  byline.textContent = `— ${name || "Anonymous"}`;

  wrapper.appendChild(quote);
  wrapper.appendChild(byline);

  list.appendChild(wrapper);
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("recommendation-form");
  const nameInput = document.getElementById("rec-name");
  const messageInput = document.getElementById("rec-message");
  const closeBtn = document.getElementById("popup-close");
  const popup = document.getElementById("popup");

  if (closeBtn) {
    closeBtn.addEventListener("click", () => showPopup(false));
  }

  if (popup) {
    popup.addEventListener("click", (e) => {
      if (e.target === popup) showPopup(false);
    });
  }

  if (!form || !messageInput) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = (nameInput?.value || "").trim();
    const message = messageInput.value.trim();

    if (!message) return;

    addRecommendation({ name, message });

    if (nameInput) nameInput.value = "";
    messageInput.value = "";

    showPopup(true);
  });
});
