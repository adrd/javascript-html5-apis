import "../assets/css/style.css";

const players = [
  {
    id: "x90pl1",
    name: "Mario",
    bio: "Italian plumber and lead character",
  },
  {
    id: "7fGlZ0",
    name: "Luigi",
    bio: "Mario's green younger brother",
  },
  {
    id: "y0SH11",
    name: "Yoshi",
    bio: "Green dinosaur turns enemies into eggs",
  },
  {
    id: "a8Pxia",
    name: "Wario",
    bio: "Mario's yellow and purple arch-rival",
  },
];

const app = document.getElementById("app");
app.innerHTML = `
  <h1>JavaScript HTML5 APIs</h1>

  <canvas width="420" height="160">
    Your browser doesn't support canvas!
  </canvas>

  <style>
    canvas {
      background: #fff
      border-radius: 5px;
      border: 3px dotted #d2d5da;
      cursor: crosshair;
    }
  </style>
`;

const init = () => {
  console.log("Supports Canvas!");

  const canvas = document.querySelector("canvas");
  const context = canvas.getContext("2d");

  console.log(context);

  context.strokeStyle = "#222";
  context.lineCap = "round";
  context.lineJoin = "round";
  context.lineWidth = 4;

  // context.fillRect(0, 0, 10, 10);
  // context.fillRect(0, 0, 100, 10);

  // context.fillStyle = "green";
  // context.fillRect(0, 0, 100, 100);

  // context.strokeRect(0, 0, 100, 100);
  // context.strokeRect(20, 20, 100, 100);

  context.beginPath();
  context.moveTo(10, 10);
  context.lineTo(20, 10);
  context.lineTo(20, 20);
  context.lineTo(10, 20);
  context.closePath();
  context.stroke();
};

if (window.HTMLCanvasElement) {
  init();
}
