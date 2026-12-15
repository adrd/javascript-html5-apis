import "../assets/css/style.css";

const app = document.getElementById("app");
app.innerHTML = `
    <h1>JavaScript HTML5 APIs</h1>
`;

const init = async () => {
  console.log("Notifications!");

  const permission = await window.Notification.requestPermission();

  switch (permission) {
    case "granted":
      console.log("Permission was granted!");
      break;
    case "denied":
      console.log("Permission was denied!");
      break;
    default: {
      console.log("Permission was not granted or denied!");
    }
  }
};

if ("Notification" in window) {
  init();
}
