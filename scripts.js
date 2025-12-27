const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let snowflakes = [];

for (let i = 0; i < 300; i++) {
  snowflakes.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 4 + 1,
    d: Math.random() * 1,
    opacity: Math.random() * 0.5 + 0.5,
    wind: Math.random() * 0.5 - 0.25 // slight wind
  });
}

function drawSnow() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "white";
  ctx.beginPath();

  for (let i = 0; i < snowflakes.length; i++) {
    let f = snowflakes[i];
    ctx.globalAlpha = f.opacity;
    ctx.moveTo(f.x, f.y);
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2, true);
  }

  ctx.fill();
  ctx.globalAlpha = 1; // Reset alpha
  moveSnow();
  twinkleSnow();
}

function moveSnow() {
  for (let i = 0; i < snowflakes.length; i++) {
    let f = snowflakes[i];
    f.y += Math.pow(f.d, 2) + 1;
    f.x += f.wind + Math.sin(f.y * 0.01 + i) * 0.3; // add jiggle

    if (f.y > canvas.height) {
      snowflakes[i] = {
        x: Math.random() * canvas.width,
        y: 0,
        r: f.r,
        d: f.d,
        opacity: Math.random() * 0.5 + 0.5,
        wind: Math.random() * 0.5 - 0.25
      };
    }
    // Wrap around horizontally
    if (f.x > canvas.width) f.x = 0;
    if (f.x < 0) f.x = canvas.width;
  }
}

function twinkleSnow() {
  for (let i = 0; i < snowflakes.length; i++) {
    let f = snowflakes[i];
    f.opacity += (Math.random() - 0.5) * 0.1;
    f.opacity = Math.max(0.3, Math.min(1, f.opacity));
  }
}

setInterval(drawSnow, 25);
