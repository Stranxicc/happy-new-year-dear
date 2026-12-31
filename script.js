const introOverlay = document.getElementById("introOverlay");
const openBtn = document.getElementById("openBtn");
const mainContent = document.getElementById("mainContent");
const blessingText = document.getElementById("blessingText");
const nextBlessingBtn = document.getElementById("nextBlessingBtn");
const fireworkBtn = document.getElementById("fireworkBtn");
const copyLinkBtn = document.getElementById("copyLinkBtn");
const toast = document.getElementById("toast");

// 2027 Blessings List
const blessings = [
  "✨ Is saal aapke saare ruke hue kaam poore hon aur har din kuch naya seekhne ko mile!",
  "🌟 2027 mein aapki zindagi mein khushiyan, acchi sehat aur beshumar tarakki aaye!",
  "🚀 Naya saal aapke har sapne ko haqeeqat mein badalne ka saal bane!",
  "💛 Aap aur aapka parivar hamesha khush, surakshit aur muskurata rahe!",
  "🎉 Har subah nayi umeed aur har shaam sukoon lekar aaye — Happy New Year 2027!",
  "🔥 2027 aapki life ka sabse best aur memorable saal sabit ho!"
];

let blessingIndex = 0;

// Open Surprise Wish
openBtn.addEventListener("click", () => {
  introOverlay.classList.add("fade-out");
  mainContent.classList.remove("hidden");
  launchBurst(5);
});

// Change Blessing
nextBlessingBtn.addEventListener("click", () => {
  blessingIndex = (blessingIndex + 1) % blessings.length;
  blessingText.style.opacity = "0";
  setTimeout(() => {
    blessingText.textContent = blessings[blessingIndex];
    blessingText.style.opacity = "1";
  }, 200);
  createFirework(
    Math.random() * canvas.width * 0.8 + canvas.width * 0.1,
    Math.random() * canvas.height * 0.4 + 60
  );
});

// Launch Fireworks Button
fireworkBtn.addEventListener("click", () => {
  launchBurst(4);
});

// Copy Link
copyLinkBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    showToast("Link copy ho gaya! ✨");
  } catch {
    showToast("Link copy nahi ho paya, browser bar se copy karein.");
  }
});

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2400);
}

// --- Fireworks Canvas Animation ---
const canvas = document.getElementById("fireworksCanvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const colors = ["#ffe29f", "#f7b733", "#ff6b6b", "#4ecdc4", "#a78bfa", "#ffffff", "#ff9ff3"];

class Particle {
  constructor(x, y, color) {
    this.x = x;
    this.y = y;
    this.color = color;
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 5 + 1.5;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.alpha = 1;
    this.decay = Math.random() * 0.015 + 0.012;
    this.size = Math.random() * 2.5 + 1.5;
  }

  update() {
    this.vx *= 0.98;
    this.vy *= 0.98;
    this.vy += 0.04;
    this.x += this.vx;
    this.y += this.vy;
    this.alpha -= this.decay;
  }

  draw() {
    ctx.save();
    ctx.globalAlpha = Math.max(this.alpha, 0);
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
    ctx.restore();
  }
}

function createFirework(x, y) {
  const color = colors[Math.floor(Math.random() * colors.length)];
  for (let i = 0; i < 42; i++) {
    particles.push(new Particle(x, y, color));
  }
}

function launchBurst(count) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const x = Math.random() * canvas.width * 0.8 + canvas.width * 0.1;
      const y = Math.random() * canvas.height * 0.45 + 60;
      createFirework(x, y);
    }, i * 220);
  }
}

// Tap anywhere to launch fireworks (except on buttons)
document.addEventListener("click", (e) => {
  if (e.target.tagName !== "BUTTON" && introOverlay.classList.contains("fade-out")) {
    createFirework(e.clientX, e.clientY);
  }
});

// Auto ambient fireworks
setInterval(() => {
  if (introOverlay.classList.contains("fade-out")) {
    const x = Math.random() * canvas.width * 0.8 + canvas.width * 0.1;
    const y = Math.random() * canvas.height * 0.4 + 50;
    createFirework(x, y);
  }
}, 2200);

function animate() {
  ctx.fillStyle = "rgba(7, 11, 26, 0.22)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let i = particles.length - 1; i >= 0; i--) {
    particles[i].update();
    particles[i].draw();
    if (particles[i].alpha <= 0) {
      particles.splice(i, 1);
    }
  }
  requestAnimationFrame(animate);
}

animate();