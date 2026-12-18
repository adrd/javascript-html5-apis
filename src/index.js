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
    const { latitude, longitude, accuracy } = coords;
    console.log(latitude, longitude, accuracy);

    app.innerHTML += `
      <p>Accuracy: ${accuracy}</p>
      <iframe
        width="600"
        height="250"
        frameborder="0"
        src="https://maps.google.com/maps?q=${latitude},${longitude}&amp;z=14&amp;output=embed"
      >
      </iframe>
    `;
  };

  const handleError = (error) => {
    console.log(error);

    switch (error.code) {
      case error.PERMISSION_DENIED:
        console.log("You denied Geolocation, feel free to enable it again!");
        break;
      case error.POSITION_UNAVAILABLE:
        console.log(error.message);
        break;
      case error.TIMEOUT:
        console.log(error.message);
        break;
      default:
        console.log("Unknown error!");
        break;
    }
  };

  const options = {
    timeout: 1000,
    maximumAge: 0,
    enableHighAccuracy: true,
  };

  navigator.geolocation.getCurrentPosition(handleSuccess, handleError, options);
};

if ("geolocation" in window.navigator) {
  console.log("Geolocation is supported!");
  init();
} else {
  console.log("Geolocation is not supported!");
}
