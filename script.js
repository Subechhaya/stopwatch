let timer = null;
let ms = 0;
let sec = 0;
let min = 0;

const display = document.getElementById("display");
const lapsContainer = document.getElementById("lapsContainer");

document.getElementById("startBtn").addEventListener("click", function () {
    if (timer !== null) return; 

    timer = setInterval(function () {
        ms++;
        if (ms == 100) {
            ms = 0;
            sec++;
        }
        if (sec == 60) {
            sec = 0;
            min++;
        }

        let m = min < 10 ? "0" + min : min;
        let s = sec < 10 ? "0" + sec : sec;
        let msDisplay = ms < 10 ? "0" + ms : ms;

        display.textContent = m + ":" + s + ":" + msDisplay;
    }, 10); 
});

document.getElementById("stopBtn").addEventListener("click", function () {
    clearInterval(timer);
    timer = null;
});

document.getElementById("resetBtn").addEventListener("click", function () {
    clearInterval(timer);
    timer = null;
    ms = 0; sec = 0; min = 0;
    display.textContent = "00:00:00";
    lapsContainer.innerHTML = ""; 
});

document.getElementById("lapBtn").addEventListener("click", function () {
    if (display.textContent === "00:00:00") return;

    const lapEntry = document.createElement("div");
    lapEntry.className = "lap-item";
    lapEntry.textContent = "Lap Time: " + display.textContent;

    lapEntry.addEventListener("click", function () {
        lapEntry.remove();
    });
    lapsContainer.appendChild(lapEntry);
});