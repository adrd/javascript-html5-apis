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
`;

const init = () => {
  console.log("Supports Canvas!");
};

if (window.HTMLCanvasElement) {
  init();
}
