const canvas = document.getElementById("whiteboard");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let drawing = false;
let backgroundImage = new Image();
// backgroundImage.src = "20250527_223243.jpg";  // Replace with your image path

backgroundImage.onload = () => {
  ctx.drawImage(backgroundImage, 0, 0, canvas.width, canvas.height);
};

// Drawing functions
function startDraw(e) {
  drawing = true;
  ctx.beginPath();
  ctx.moveTo(e.clientX, e.clientY);
}

function draw(e) {
  if (!drawing) return;
  ctx.lineWidth = 2;
  ctx.lineCap = "round";
  ctx.strokeStyle = "#000";
  ctx.lineTo(e.clientX, e.clientY);
  ctx.stroke();
}

function stopDraw() {
  drawing = false;
  ctx.closePath();
}

function clearDrawing() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(backgroundImage, 0, 0, canvas.width, canvas.height);
}

// Event listeners
canvas.addEventListener("mousedown", startDraw);
canvas.addEventListener("mousemove", draw);
canvas.addEventListener("mouseup", stopDraw);
canvas.addEventListener("mouseleave", stopDraw);
