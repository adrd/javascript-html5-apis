import "../assets/css/style.css";
import autumnMp4 from "../assets/media/autumn.mp4";

import playIcon from "../assets/img/icons/play.svg";
import pauseIcon from "../assets/img/icons/pause.svg";
import stopIcon from "../assets/img/icons/stop.svg";
import volumeIcon from "../assets/img/icons/volume.svg";
import volumeMuteIcon from "../assets/img/icons/volume-mute.svg";
import pipIcon from "../assets/img/icons/popup.svg";
import fullscreenIcon from "../assets/img/icons/fullscreen.svg";

const app = document.getElementById("app");
app.innerHTML = `
    <h1>JavaScript HTML5 APIs</h1>

    <div class="player">

      <video class="media">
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
          <span class="player__duration"></span>
        </div>

        <button type="button" class="player__fullscreen" aria-label="Fullscreen">
          <img src="${fullscreenIcon}" alt="Fullscreen Icon">
        </button>

        <button type="button" class="player__pip" aria-label="Picture-in-Picture">
          <img src="${pipIcon}" alt="Picture-in-Picture Icon">
        </button>

        <div class="player__sound">
          <img src="${volumeIcon}" class="player__mute" alt="Volume Icon">
          <input type="range" class="player__volume" min="0" max="100" value="100">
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
const duration = player.querySelector(".player__duration");
const volume = player.querySelector(".player__volume");
const volumeToggle = player.querySelector(".player__mute");
const pip = player.querySelector(".player__pip");

let totalDuration;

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

const getTime = (duration) => {
  // console.log(duration);
  // console.log(duration.toFixed());

  const time = parseInt(duration.toFixed(), 10);

  // console.log(time / 60);

  const minutes = `${parseInt(time / 60)}`.padStart(2, 0);
  const seconds = `${time % 60}`.padStart(2, 0);

  return `${minutes}:${seconds}`;
};

const setInitialDuration = (e) => {
  // console.log(getTime(e.target.duration));

  totalDuration = getTime(e.target.duration);

  duration.innerText = `00:00 / ${totalDuration}`;
};

const setDuration = (e) => {
  // console.log(e.target);
  // console.log(e.target.currentTime / e.target.duration);

  const currentDuration = getTime(e.target.currentTime);

  const progress = (e.target.currentTime / e.target.duration) * 100;
  // console.log(progress);

  timeline.value = progress;

  duration.innerText = `${currentDuration} / ${totalDuration}`;
};

const skipToPosition = (e) => {
  // console.log(e.target.value);
  // console.log(parseInt(e.target.value, 10));
  // console.log(parseInt(e.target.value, 10) / 100);

  const position = parseInt(e.target.value, 10) / 100;

  // console.log(media.duration, position);
  // console.log(media.duration * position);

  media.currentTime = media.duration * position;
};

const setVolume = (e) => {
  const position = parseInt(e.target.value, 10) / 100;
  // console.log(position);

  media.volume = position;
  // console.log(media.volume);

  volumeToggle.src = media.volume > 0 ? volumeIcon : volumeMuteIcon;
};

const toggleVolume = () => {
  const isMuted = media.volume === 0;
  // console.log(media.volume);
  volumeToggle.src = isMuted ? volumeIcon : volumeMuteIcon;

  volume.value = isMuted ? 100 : 0;

  volume.dispatchEvent(new Event("input"));
  // media.volume = isMuted ? 1 : 0;
};

play.addEventListener("click", toggleMediaStatus);
stop.addEventListener("click", stopMedia);

media.addEventListener("durationchange", setInitialDuration);
media.addEventListener("timeupdate", setDuration);
media.addEventListener("ended", stopMedia);

timeline.addEventListener("input", skipToPosition);

volume.addEventListener("input", setVolume);
volumeToggle.addEventListener("click", toggleVolume);

const initPictureInPicture = () => {
  pip.addEventListener("click", () => {
    if (!document.pictureInPictureElement) {
      // console.log(document.pictureInPictureElement);
      media.requestPictureInPicture();
    } else {
      document.exitPictureInPicture();
    }
  });

  media.addEventListener("enterpictureinpicture", () => {
    console.log("Entered PiP");
  });

  media.addEventListener("leavepictureinpicture", () => {
    console.log("Left PiP");
  });
};

// check if pictureInPictureEnabled is enabled
if ("pictureInPictureEnabled" in document) {
  initPictureInPicture();
}

let wasPlaying;

const initPageVisibility = () => {
  // console.log(document.visibilityState);

  const handleVisibilityChange = (e) => {
    // console.log(document.visibilityState);
    // console.log(e.target.visibilityState);

    const { visibilityState } = e.target;
    // console.log(visibilityState);

    switch (visibilityState) {
      case "hidden": {
        // console.log("Document is hidden!");

        const isPlaying = !media.paused;

        if (isPlaying) {
          wasPlaying = true;
          toggleMediaStatus();
        } else {
          wasPlaying = false;
        }

        break;
      }
      case "visible": {
        // console.log("Document is visible!");

        if (wasPlaying) {
          toggleMediaStatus();
        }

        break;
      }
    }
  };

  document.addEventListener("visibilitychange", handleVisibilityChange);
};

// check if visibilityState is enabled
if ("visibilityState" in document) {
  initPageVisibility();
}

const fullscreen = player.querySelector(".player__fullscreen");

const initFullscreen = () => {
  // console.log("Fullscreen mode enabled!");
  // console.log(fullscreen);

  fullscreen.addEventListener("click", async () => {
    try {
      if (document.fullscreenElement === null) {
        await media.requestFullscreen();
      }
    } catch (error) {
      console.warn(error);
    }

    setTimeout(() => {
      console.log("trying...");

      if (document.fullscreenElement !== null) {
        document.exitFullscreen();
      }
    }, 2500);
  });

  document.addEventListener("fullscreenchange", () => {
    // console.log("Fullscreen mode!");

    if (document.fullscreenElement !== null) {
      console.log("Entered fullscreen mode!");
    } else {
      console.log("Exited fullscreen mode!");
    }
  });
};

// check if fullscreen mode is enabled
if (document.fullscreenEnabled) {
  initFullscreen();
}
