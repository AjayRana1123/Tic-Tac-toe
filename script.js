// ===== Elements =====
let boxes = document.getElementsByClassName("tic");
let info = document.getElementsByClassName("info")[0];
let line = document.querySelector(".line");
let resultImg = document.querySelector(".result img");
let second = document.querySelector(".second");
let restartBtn = document.querySelector(".restart");

// ===== Sounds =====
let turnmusic = new Audio("ting.mp3");
let gameovermusic = new Audio("gameover.mp3");

// ===== Game State =====
let turn = "X";
let gameover = false;

// ===== Media Query (mobile / desktop class) =====
const mq = window.matchMedia("(max-width: 614px)");

function handleScreenChange(e) {
    if (e.matches) {
        second.classList.remove("desktop");
        second.classList.add("mobile");
    } else {
        second.classList.remove("mobile");
        second.classList.add("desktop");
    }
}
handleScreenChange(mq);
mq.addEventListener("change", handleScreenChange);

// ===== Change Turn =====
const changeTurn = () => {
    turn = turn === "X" ? "O" : "X";
};

// ===== Winning Patterns + line positions =====
// [a,b,c, left, top, rotateDeg, length]
let wins = [
    [0,1,2, 50,50, 0, 200],
    [3,4,5, 50,150, 0, 200],
    [6,7,8, 50,250, 0, 200],
    [0,3,6, 50,50, 90, 200],
    [1,4,7,150,50, 90, 200],
    [2,5,8,250,50, 90, 200],
    [0,4,8, 50,50, 45, 282],
    [2,4,6,250,50,135, 282],
];

// ===== Check Win =====
const checkwin = () => {
    let boxtext = document.getElementsByClassName("tic");

    wins.forEach(e => {
        if (
            boxtext[e[0]].innerText !== "" &&
            boxtext[e[0]].innerText === boxtext[e[1]].innerText &&
            boxtext[e[1]].innerText === boxtext[e[2]].innerText
        ) {
            info.innerText = boxtext[e[0]].innerText + " Won 🎉";
            gameover = true;
            gameovermusic.play();

            // Show winner image
            resultImg.style.transform = "translateX(-50%) scale(1)";

           // Draw win line dynamically
let box0 = boxtext[e[0]];
let box2 = boxtext[e[2]];
let line = document.querySelector(".line");

// Get center positions
let rect0 = box0.getBoundingClientRect();
let rect2 = box2.getBoundingClientRect();
let parentRect = document.querySelector(".container").getBoundingClientRect();

let x1 = rect0.left + rect0.width / 2 - parentRect.left;
let y1 = rect0.top + rect0.height / 2 - parentRect.top;

let x2 = rect2.left + rect2.width / 2 - parentRect.left;
let y2 = rect2.top + rect2.height / 2 - parentRect.top;

// Distance between centers
let length = Math.hypot(x2 - x1, y2 - y1);

// Angle of line
let angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;

// Apply styles
line.style.width = length + "px";
line.style.left = x1 + "px";
line.style.top = y1 + "px";
line.style.transform = `rotate(${angle}deg)`;

        }
    });
};

// ===== Game Click Logic =====
Array.from(boxes).forEach((element) => {
    element.addEventListener("click", () => {
        if (element.innerText === "" && !gameover) {
            element.innerText = turn;
            turnmusic.play();

            checkwin();

            if (!gameover) {
                changeTurn();
                info.innerText = "Turn for " + turn;
            }
        }
    });
});

// ===== Restart Game =====
restartBtn.addEventListener("click", () => {
    Array.from(boxes).forEach(box => box.innerText = "");
    turn = "X";
    gameover = false;
    info.innerText = "Turn for X";

    // Hide image
    resultImg.style.transform = "translateX(-50%) scale(0)";

    // Hide line
    line.style.width = "0";
});
