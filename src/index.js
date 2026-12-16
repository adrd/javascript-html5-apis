import "../assets/css/style.css";
import autumnMp4 from "../assets/media/autumn.mp4";

import playIcon from "../assets/img/icons/play.svg";
import pauseIcon from "../assets/img/icons/pause.svg";
import stopIcon from "../assets/img/icons/stop.svg";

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

      <div class="player__controls">
        <button type="button" class="player__play" aria-label="Play Pause">
          <img src="${playIcon}" alt="Play Pause Icon">
        </button>
        <button type="button" class="player__stop" aria-label="Stop">
          <img src="${stopIcon}" alt="Stop Icon">
        </button>

        <div class="player__progress"> 
          <input type="range" class="player__timeline" min="0" max="100" value="0">
        </div>
      </div>
    </div>
`;

const player = document.querySelector(".player");
const play = player.querySelector(".player__play");
const playImg = play.querySelector("img");
const stop = player.querySelector(".player__stop");
const media = player.querySelector(".media");
const timeline = player.querySelector(".player__timeline");

const toggleMediaStatus = () => {
  // console.log(media);

  if (media.paused) {
    media.play();
    playImg.src = pauseIcon;
  } else {
    media.pause();
    playImg.src = playIcon;
  }
};

const stopMedia = () => {
  media.pause();
  media.currentTime = 0;
  playImg.src = playIcon;
};

const setDuration = (e) => {
  // console.log(e.target);
  // console.log(e.target.currentTime / e.target.duration);

  const progress = (e.target.currentTime / e.target.duration) * 100;
  // console.log(progress);

  timeline.value = progress;
};

play.addEventListener("click", toggleMediaStatus);
stop.addEventListener("click", stopMedia);

media.addEventListener("timeupdate", setDuration);
