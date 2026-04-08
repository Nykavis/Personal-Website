import { prepare, layout } from "./vendor/pretext/dist/layout.js";

const sourceText = document.querySelector("#sourceText");
const widthRange = document.querySelector("#widthRange");
const lineHeightRange = document.querySelector("#lineHeightRange");
const widthValue = document.querySelector("#widthValue");
const lineHeightValue = document.querySelector("#lineHeightValue");
const predictedHeight = document.querySelector("#predictedHeight");
const predictedLines = document.querySelector("#predictedLines");
const actualHeight = document.querySelector("#actualHeight");
const deltaValue = document.querySelector("#deltaValue");
const measuredFrame = document.querySelector("#measuredFrame");
const renderFrame = document.querySelector("#renderFrame");
const renderedText = document.querySelector("#renderedText");
const summaryText = document.querySelector("#summaryText");

let prepared = null;

function getFontShorthand() {
  return '16px "Space Grotesk"';
}

function syncFrames(width, lineHeight) {
  measuredFrame.style.setProperty("--frame-width", `${width}px`);
  measuredFrame.style.setProperty("--line-height", `${lineHeight}px`);
  renderFrame.style.setProperty("--frame-width", `${width}px`);
  renderFrame.style.setProperty("--line-height", `${lineHeight}px`);
  renderedText.style.lineHeight = `${lineHeight}px`;
  renderedText.style.font = getFontShorthand();
}

function prepareText() {
  prepared = prepare(sourceText.value, getFontShorthand());
}

function render() {
  const width = Number(widthRange.value);
  const lineHeight = Number(lineHeightRange.value);
  syncFrames(width, lineHeight);

  if (prepared === null) {
    prepareText();
  }

  const result = layout(prepared, width, lineHeight);
  renderedText.textContent = sourceText.value;

  const domHeight = Math.round(renderedText.getBoundingClientRect().height);
  const predicted = Math.round(result.height);
  const delta = predicted - domHeight;

  widthValue.textContent = String(width);
  lineHeightValue.textContent = String(lineHeight);
  predictedHeight.textContent = `${predicted}px`;
  predictedLines.textContent = String(result.lineCount);
  actualHeight.textContent = `${domHeight}px`;
  deltaValue.textContent = `${delta}px`;
  summaryText.textContent = `Pretext predicts ${result.lineCount} lines and about ${predicted}px total height before the browser performs full layout.`;
}

sourceText.addEventListener("input", () => {
  prepareText();
  render();
});

widthRange.addEventListener("input", render);
lineHeightRange.addEventListener("input", render);

window.addEventListener("load", () => {
  prepareText();
  render();
});
