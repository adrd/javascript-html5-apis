import "../assets/css/style.css";
import autumnMp4 from "../assets/media/autumn.mp4";

const app = document.getElementById("app");
app.innerHTML = `
    <h1>JavaScript HTML5 APIs</h1>

    <div class="player">
      <video controls>
        <source src="${autumnMp4}" type="video/mp4">
        <p>
          HTML5 Video is not supported.
          <a href="${autumnMp4}">Download this video</a> instead.
        </p>
      </video>
    </div>
`;
