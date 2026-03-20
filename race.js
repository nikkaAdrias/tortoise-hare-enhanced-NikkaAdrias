// render the track with the tortoise and hare emojis
// start the race with a button click
// trigger the move of the tortoise and hare every second
// fix the position if they go beyond the track length
// render the track again with the new positions of the tortoise and hare
// determine the winner when one of them reaches the end of the track
// start button click event listener

const startBtn = document.getElementById("startBtn");
const messageEl = document.getElementById("message");
const trackEl = document.getElementById("track");
const tortoiseScoreEl = document.getElementById("tortoiseScore");
const hareScoreEl = document.getElementById("hareScore");

const TRACK_LENGTH = 70;

let tortoisePosition = 1;
let harePosition = 1;
let raceIntervalId = null;

let tortoiseWins = 0;
let hareWins = 0;

// start the race with a button click
startBtn.addEventListener("click", startRace);

function startRace() {
    tortoisePosition = 1;
    harePosition = 1;

    messageEl.textContent = "BANG!!! AND THEY'RE OFF!!!";
    startBtn.disabled = true;

    // avoid double races
    if (raceIntervalId !== null) {
        clearInterval(raceIntervalId);
    }

    renderTrack();

    // trigger the move of the tortoise and hare every second
    raceIntervalId = setInterval(raceStep, 1000);
}

function raceStep() {
    moveTortoise(); // move tortoise randomly
    moveHare(); // move hare randomly
    clampPositions(); // fix the position if they go beyond the track length
    renderTrack(); // render the track again with the new positions of the tortoise and hare

    // check finish after each step
    if (tortoisePosition >= TRACK_LENGTH || harePosition >= TRACK_LENGTH) {
        clearInterval(raceIntervalId);
        raceIntervalId = null;
        startBtn.disabled = false;
        showResult();
    }
}

function moveTortoise() {
    // random integer 1-10
    let roll = Math.floor(Math.random() * 10) + 1;

    if (roll >= 1 && roll <= 5) {
        // 1-5: Fast plod (4 squares)
        tortoisePosition += 4;
    } else if (roll >= 6 && roll <= 7) {
        // 6-7: Slip (5 squares back)
        tortoisePosition -= 5;
    } else {
        // 8-10: Slow plod (1 square)
        tortoisePosition += 1;
    }
}

function moveHare() {
    let roll = Math.floor(Math.random() * 10) + 1;

    if (roll >= 1 && roll <= 2) {
        // 1-2: Sleep (0 squares)
        harePosition += 0;
    } else if (roll >= 3 && roll <= 4) {
        // 3-4: Big hop (9 squares)
        harePosition += 9;
    } else if (roll === 5) {
        // 5: Big slip (12 squares back)
        harePosition -= 12;
    } else if (roll >= 6 && roll <= 8) {
        // 6-8: Small hop (1 square)
        harePosition += 1;
    } else {
        // 9-10: Small slip (2 squares back)
        harePosition -= 2;
    }
}

// fix the position if they go beyond the track length
function clampPositions() {
    const MIN_POSITION = 1;
    const MAX_POSITION = TRACK_LENGTH;

    tortoisePosition = Math.min(
        MAX_POSITION,
        Math.max(MIN_POSITION, tortoisePosition),
    );

    harePosition = Math.min(MAX_POSITION, Math.max(MIN_POSITION, harePosition));
}

// render the track with the tortoise and hare emojis
function renderTrack() {
    trackEl.innerHTML = "";

    for (let i = 1; i <= TRACK_LENGTH; i++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");

        const isTortoiseHere = i === tortoisePosition;
        const isHareHere = i === harePosition;

        if (isTortoiseHere && isHareHere) {
            cell.textContent = "💥";
            cell.classList.add("both");
        } else if (isTortoiseHere) {
            cell.textContent = "🐢";
            cell.classList.add("tortoise");
        } else if (isHareHere) {
            cell.textContent = "🐇";
            cell.classList.add("hare");
        }

        trackEl.appendChild(cell);
    }
}

renderTrack(); // initial render
renderScoreboard(); // initial scoreboard

function showResult() {
    if (tortoisePosition >= TRACK_LENGTH && harePosition >= TRACK_LENGTH) {
        messageEl.textContent = "It's a tie!";
    } else if (tortoisePosition >= TRACK_LENGTH) {
        tortoiseWins++;
        messageEl.textContent = "TORTOISE WINS!!! YAY!!!";
    } else {
        hareWins++;
        messageEl.textContent = "Hare wins. Yuck.";
    }

    renderScoreboard();
}

// Add a function to display the scoreboard

function renderScoreboard() {
    tortoiseScoreEl.textContent = "Tortoise: " + tortoiseWins + " wins";
    hareScoreEl.textContent = "Hare: " + hareWins + " wins";
}
