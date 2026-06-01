let startTime = 0;
let elapsedTime = 0;
let timer = null;

function start() {
  if (timer) return; // prevent multiple intervals

  startTime = Date.now() - elapsedTime;

  timer = setInterval(() => {
    elapsedTime = Date.now() - startTime;
    updateDisplay(elapsedTime);
  }, 10);
}

function pause() {
  clearInterval(timer);
  timer = null;
}

function reset() {
  clearInterval(timer);
  timer = null;
  elapsedTime = 0;
  updateDisplay(0);
}

function updateDisplay(time) {
  let minutes = Math.floor(time / (1000 * 60));
  let seconds = Math.floor((time / 1000) % 60);
  let milliseconds = Math.floor(time % 1000);

  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;
  milliseconds = milliseconds.toString().padStart(3, "0");

  document.getElementById(
    "display"
  ).innerText = `${minutes}:${seconds}:${milliseconds}`;
}
