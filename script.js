const heartsLayer = document.getElementById("hearts-layer");
const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");

const HEART_COUNT = 32;

if (heartsLayer) {
  for (let i = 0; i < HEART_COUNT; i += 1) {
    const heart = document.createElement("span");
    heart.className = "flutter-heart";
    heart.textContent = "❤";

    const left = Math.random() * 100;
    const size = 14 + Math.random() * 30;
    const duration = 5 + Math.random() * 8;
    const delay = Math.random() * -10;
    const drift = (Math.random() * 140 - 70).toFixed(1);

    heart.style.left = `${left}%`;
    heart.style.fontSize = `${size}px`;
    heart.style.animationDuration = `${duration}s`;
    heart.style.animationDelay = `${delay}s`;
    heart.style.setProperty("--drift", `${drift}px`);

    heartsLayer.appendChild(heart);
  }
}

if (yesBtn) {
  yesBtn.addEventListener("click", () => {
    window.location.href = "yes.html";
  });
}

if (noBtn) {
  noBtn.addEventListener("click", () => {
    noBtn.disabled = true;
    noBtn.classList.add("glitch");

    setTimeout(() => {
      noBtn.style.opacity = "0";
      noBtn.style.transform = "scale(0.4)";
      noBtn.style.pointerEvents = "none";
    }, 820);

    setTimeout(() => {
      window.location.href = "no.html";
    }, 1150);
  });
}
