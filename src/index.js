import "../assets/css/style.css";

const app = document.getElementById("app");
app.innerHTML = `<h1>JavaScript HTML5 APIs</h1>`;

console.log(window.navigator.geolocation);

// const init = () => {
//   navigator.geolocation.getCurrentPosition((position) => {
//     console.log(position);
//   });
// };

const init = () => {
  const handleSuccess = ({ coords }) => {
    const { latitude, longitude } = coords;
    console.log(latitude, longitude);
  };

  navigator.geolocation.getCurrentPosition(handleSuccess);
};

if ("geolocation" in window.navigator) {
  console.log("Geolocation is supported!");
  init();
} else {
  console.log("Geolocation is not supported!");
}
