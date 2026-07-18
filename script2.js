let seconds = 0;
let minutes = 0;
let hours = 0;

let timer = null;

const display = document.getElementById("display");
const laps = document.getElementById("laps");

// Update Stopwatch
function updateTime(){

    seconds++;

    if(seconds == 60){
        seconds = 0;
        minutes++;
    }

    if(minutes == 60){
        minutes = 0;
        hours++;
    }

    let h = hours < 10 ? "0" + hours : hours;
    let m = minutes < 10 ? "0" + minutes : minutes;
    let s = seconds < 10 ? "0" + seconds : seconds;

    display.innerHTML = `${h} : ${m} : ${s}`;
}

// Start
document.getElementById("start").onclick = function(){

    if(timer !== null){
        return;
    }

    timer = setInterval(updateTime,1000);
};

// Pause
document.getElementById("pause").onclick = function(){

    clearInterval(timer);
    timer = null;

};

// Reset
document.getElementById("reset").onclick = function(){

    clearInterval(timer);

    timer = null;

    seconds = 0;
    minutes = 0;
    hours = 0;

    display.innerHTML = "00 : 00 : 00";

    laps.innerHTML = "";

};

// Lap
document.getElementById("lap").onclick = function(){

    if(timer == null){
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = display.innerHTML;

    laps.appendChild(li);

};