import "../assets/css/style.css";

const app = document.getElementById("app");
app.innerHTML = "<h1>JavaScript HTML5 APIs</h1>";

const init = () => {};

console.log(document.createElement("div"));
console.dir(document.createElement("div"));
if ("draggable" in document.createElement("div")) {
  init();
}
