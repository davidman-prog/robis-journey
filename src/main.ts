import "./style.css";
import { tokenize } from "./lang/lexer";
import { run } from "./lang/interpreter";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
<h1>המסע של רובי</h1>
<div id="board">
  <div class="cell">🤖</div>
  <div class="cell"></div>
  <div class="cell"></div>
  <div class="cell"></div>
  <div class="cell"></div>
</div>

<textarea id="code"></textarea>
<button id="run-button">הפעל</button>
`;
const button = document.querySelector<HTMLButtonElement>("#run-button")!;
const codeBox = document.querySelector<HTMLTextAreaElement>("#code")!;
const cells = document.querySelectorAll<HTMLDivElement>(".cell");

button.addEventListener("click", () => {
  const tokens = tokenize(codeBox.value);
  const steps = run(tokens);
  const last = steps[steps.length - 1] ?? { row: 0, col: 0 };
  if (last.col < 0 || last.col >= cells.length) return;

  for (let i = 0; i < cells.length; i++) {
    cells[i].textContent = "";
  }
  cells[last.col].textContent = "🤖";
});
