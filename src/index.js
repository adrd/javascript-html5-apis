import "../assets/css/style.css";

const app = document.getElementById("app");
app.innerHTML = `
  <h1>JavaScript HTML5 APIs</h1>
  <pre class="source" contenteditable>export class Pizza extends Food {
  constructor (private name: string) {}
}
  </pre>

  <button type="button" class="copy">Copy</button>
  <button type="button" class="paste">Paste</button>

  <style>
    .source{
      background: #15181e;
      text-align: left;
      max-width: 95%;
      margin: 25px auto;
      font-size: 16px;
      color: #fff;
      padding: 25px;
      border-radius: 5px;
      box-sizing: border-box;
    } 
  </style>
`;

const init = () => {
  console.log("Clipboard API!");

  const copy = document.querySelector(".copy");

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText("Hello Async Await Clipboard!!!");
      console.log("Copied!");
    } catch (error) {
      console.log("Failed to copy!", error);
    }
  };

  copy.addEventListener("click", copyToClipboard);
};

if ("clipboard" in window.navigator) {
  init();
}
