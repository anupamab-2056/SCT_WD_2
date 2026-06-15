const display = document.getElementById("display");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");

const laps = document.getElementById("laps");
const statusText = document.getElementById("status");

let startTime = 0;
let elapsedTime = 0;
let timer = null;
let running = false;
let lapCount = 1;

function updateTime() {

    elapsedTime = Date.now() - startTime;

    let hours = Math.floor(elapsedTime / 3600000);
    let minutes = Math.floor((elapsedTime % 3600000) / 60000);
    let seconds = Math.floor((elapsedTime % 60000) / 1000);
    let milliseconds = Math.floor((elapsedTime % 1000) / 10);

    display.textContent =
        String(hours).padStart(2, '0') + ":" +
        String(minutes).padStart(2, '0') + ":" +
        String(seconds).padStart(2, '0') + ":" +
        String(milliseconds).padStart(2, '0');
}

startBtn.addEventListener("click", () => {

    if (!running) {

        startTime = Date.now() - elapsedTime;

        timer = setInterval(updateTime, 10);

        running = true;

        statusText.textContent = "Running";
        statusText.style.color = "#22c55e";
    }
});

pauseBtn.addEventListener("click", () => {

    clearInterval(timer);

    running = false;

    statusText.textContent = "Paused";
    statusText.style.color = "#f59e0b";
});

resetBtn.addEventListener("click", () => {

    clearInterval(timer);

    running = false;

    startTime = 0;
    elapsedTime = 0;
    lapCount = 1;

    display.textContent = "00:00:00:00";

    laps.innerHTML = "";

    statusText.textContent = "Ready";
    statusText.style.color = "#94a3b8";
});

lapBtn.addEventListener("click", () => {

    if (running) {

        const li = document.createElement("li");

        li.innerHTML =
        `<span>Lap ${lapCount}</span>
         <span>${display.textContent}</span>`;

        laps.prepend(li);

        lapCount++;
    }
});