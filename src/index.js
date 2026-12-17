import "../assets/css/style.css";

const app = document.getElementById("app");
app.innerHTML = `
  <h1>JavaScript HTML5 APIs</h1>

  <div class="info"></div>
`;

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

const info = document.querySelector(".info");

const render = (state) => {
  info.innerHTML = `
    <h3>${state.name}</h3>
    <p>${state.bio}</p>
  `;
};

const init = () => {
  console.log("history api!");

  if (location.pathname === "/") {
    const player = players[0];
    // console.log(player);

    history.replaceState(player, "", player.id);

    render(player);
  }
};

if (window.history && window.history.pushState) {
  init();
}
