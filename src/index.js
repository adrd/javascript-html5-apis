import "../assets/css/style.css";

const app = document.getElementById("app");
app.innerHTML = `<h1>JavaScript HTML5 APIs</h1>`;

const ls = window.localStorage;

ls.setItem("cookies", "true");

console.log(ls.getItem("cookies") === true);
console.log(ls.getItem("cookies") === "true");
