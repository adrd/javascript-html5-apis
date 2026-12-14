import "../assets/css/style.css";

const app = document.getElementById("app");
app.innerHTML = `
    <h1>JavaScript HTML5 APIs</h1>
    <div class="uploader">
        <h2>Upload your files ✨</h2>
        <p>Accepts only .png, .jpg, .svg</p>
        <div class="dropzone">📂 Drag to Upload</div>
    </div>

    <style>
        .uploader {
            box-sizing: border-box;
            max-width: 90%;
            border-radius: 10px;
            border-bottom: 3px solid #d2d5da;
            margin: 25px auto;
            padding: 25px;
            background: #fff;
        }

        .dragme {
            background: #ce1f99;
            border-radius: 5px;
            width: 50px;
            height: 50px;
        }

        .dropzone {
            border-radius: 5px;
            margin-top: 25px;
            padding: 25px;
            border: 2px dashed #d2d5da;
            background: #f1f2f5;
        }

        .active {
            background: #ebfff6;
            border-color: #24b373;
        }
    </style>
`;

const init = () => {
  const dropzone = document.querySelector(".dropzone");

  dropzone.addEventListener("dragenter", (e) => {
    // console.log(e, "dragenter");

    e.target.classList.add("active");
  });

  dropzone.addEventListener("dragleave", (e) => {
    // console.log(e, "dragleave");

    e.target.classList.remove("active");
  });

  dropzone.addEventListener("dragover", (e) => {
    // console.log("Dragging...", e);
    // console.log("Dragging...");
    // console.log(e.dataTransfer);

    e.preventDefault();

    // e.dataTransfer.dropEffect = "move";
    // e.dataTransfer.dropEffect = "link";
    e.dataTransfer.dropEffect = "copy";
  });

  dropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    e.stopPropagation();

    e.target.classList.remove("active");

    const { files } = e.dataTransfer;
    handleFileUpload(files);

    console.log("Drop");
  });

  const isAllowedType = (file) => {
    return ["image/png", "image/jpeg", "image/svg+xml"].includes(file.type);
  };

  const handleFileUpload = (files) => {
    // console.log(files);
    // console.log(Array.from(files).filter(isAllowedType));

    const filesToUpload = [...files].filter(isAllowedType);

    console.log(filesToUpload);
  };

  document.addEventListener("dragover", (e) => e.preventDefault());
  document.addEventListener("drop", (e) => e.preventDefault());
};

// console.log(document.createElement("div"));
// console.dir(document.createElement("div"));
if ("draggable" in document.createElement("div")) {
  init();
}
