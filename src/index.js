import "../assets/css/style.css";

const app = document.getElementById("app");
app.innerHTML = `
  <h1>JavaScript HTML5 APIs</h1>

  <h2>E-Signature ✍️</h2>

  <canvas width="420" height="160">
    Your browser doesn't support canvas!
  </canvas>

  <button type="button" class="save">Save</button>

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
  const { left, top } = canvas.getBoundingClientRect();

  console.log(context);

  context.strokeStyle = "#222";
  context.lineCap = "round";
  context.lineJoin = "round";
  context.lineWidth = 4;

  // canvas.addEventListener("mousemove", (e) => {
  //   console.log(e);
  // });

  let state = {
    drawing: false,
    start: {
      x: null,
      y: null,
    },
    end: {
      x: null,
      y: null,
    },
  };

  canvas.addEventListener("mousedown", ({ clientX, clientY }) => {
    state = {
      ...state,
      drawing: true,
      start: { x: clientX - left, y: clientY - top },
    };
  });

  console.log(left, top);

  canvas.addEventListener("mousemove", ({ clientX, clientY }) => {
    // console.log(clientX, clientY);

    state = {
      ...state,
      end: { x: clientX - left, y: clientY - top },
    };

    // console.log(state);
  });

  canvas.addEventListener("mouseup", () => {
    state = { ...state, drawing: false };
  });

  canvas.addEventListener("mouseleave", () => {
    state = { ...state, drawing: false };
  });

  canvas.addEventListener("dblclick", () => {
    context.clearRect(0, 0, canvas.width, canvas.height);
  });

  (function render() {
    if (state.drawing) {
      context.beginPath();
      context.moveTo(state.start.x, state.start.y);
      context.lineTo(state.end.x, state.end.y);
      context.stroke();

      state = { ...state, start: { ...state.end } };
    }

    window.requestAnimationFrame(render);
  })();

  const save = document.querySelector(".save");

  save.addEventListener("click", () => {
    // console.log(canvas.toDataURL());

    const a = document.createElement("a");
    a.href = canvas.toDataURL();
    a.innerText = "Download";
    a.setAttribute("download", "canvas-drawing");

    app.append(a);
  });
};

if (window.HTMLCanvasElement) {
  init();
}
