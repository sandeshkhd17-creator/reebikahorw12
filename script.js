// Birthday website interactions.
// Background music is intentionally not added yet.
// We can add and explain it together later.

const giftButton = document.getElementById("giftButton");
const giftMessage = document.getElementById("giftMessage");

if (giftButton && giftMessage) {
  giftButton.addEventListener("click", () => {
    giftMessage.hidden = false;
    giftButton.querySelector(".gift-box").textContent = "✨";
    giftButton.querySelector("small").textContent = "YOUR SURPRISE IS OPEN";
    giftButton.disabled = true;
  });
}
