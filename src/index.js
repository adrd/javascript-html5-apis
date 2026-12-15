import "../assets/css/style.css";
import autumnMp4 from "../assets/media/autumn.mp4";

const app = document.getElementById("app");
app.innerHTML = `
    <h1>JavaScript HTML5 APIs</h1>

    <div class="player">
      <video class="media" controls>
        <source src="${autumnMp4}" type="video/mp4">
        <p>
          HTML5 Video is not supported.
          <a href="${autumnMp4}">Download this video</a> instead.
        </p>
      </video>
    </div>
`;

const player = document.querySelector(".player");
const media = player.querySelector(".media");

media.addEventListener("durationchange", (e) => console.log(e.target));
media.addEventListener("durationchange", (e) => console.dir(e.target));
media.addEventListener("durationchange", (e) => console.log(e.target.duration));

media.addEventListener("canplay", () => console.log("Ready!"));

media.addEventListener("canplaythrough", () =>
  console.log("Can Play Through!"),
);

media.addEventListener("timeupdate", (e) => console.log(e.target.currentTime));

media.addEventListener("play", (e) => console.log("Play", !e.target.paused));
media.addEventListener("playing", () => console.log("Playing"));
media.addEventListener("pause", (e) => console.log("Pause", e.target.paused));
media.addEventListener("ended", () => console.log("Ended"));
