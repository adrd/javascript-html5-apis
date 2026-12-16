import "../assets/css/style.css";

const app = document.getElementById("app");
app.innerHTML = `<h1>JavaScript HTML5 APIs</h1>`;

const init = () => {
  console.log("history api!");
};

if (window.history && window.history.pushState) {
  init();
}
