let winner = null;
let playerWinCount = 0;
let comWinCount = 0;
let possibleMoves = [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [2, 2]];
let winners = [-1, 0, 1, 1, -1, 0, 0, 1, -1];
let playerMove = null;
let computerMove = null;
let ySc = document.querySelector("#you-score");
let cSc = document.querySelector("#comp-score");
let orgMsgP = ySc.innerText;
let orgMsgC = cSc.innerText;


ySc.innerText = orgMsgP + ` ${playerWinCount}`;
cSc.innerText = orgMsgC + ` ${comWinCount}`;

let selection = (value) => {
    winner = null;
    let ID = value.target.id;
    if (ID === "rock") playerMove = 0;
    else if (ID === "paper") playerMove = 1;
    else if (ID === "scissor") playerMove = 2;

    computerMove = Math.floor(Math.random() * 3);

    for (let i = 0; i < possibleMoves.length; i++) {
        if ((possibleMoves[i][0] === playerMove) && (possibleMoves[i][1] === computerMove)) winner = winners[i];
    }
    let update = document.querySelector(".scoretitle");
    let originalTxt = update.innerText;
    update.classList.add("winner-update");
    if (winner === 0) {
        update.innerText = "YOU LOST:(";
        comWinCount++;
    } else if (winner === 1) {
        update.innerText = "YOU WON!!";
        playerWinCount++;
    } else if (winner === -1) {
        update.innerText = "GAME DRAW! PLAY AGAIN.";
    }

    setTimeout(() => {
        update.innerText = originalTxt;
        update.classList.remove("winner-update");
    }, 1500);

    let ySc = document.querySelector("#you-score");
    let cSc = document.querySelector("#comp-score");

    ySc.innerText = orgMsgP + ` ${playerWinCount}`;
    cSc.innerText = orgMsgC + ` ${comWinCount}`;


}

let gridArr = document.querySelectorAll(".grid");
gridArr.forEach((val) => {
    val.addEventListener("click", selection);
})

let restart = () => {
    playerWinCount = 0;
    comWinCount = 0;
    playerMove = null;
    computerMove = null;
    ySc.innerText = orgMsgP + ` ${playerWinCount}`;
    cSc.innerText = orgMsgC + ` ${comWinCount}`;
}

let restartBtn = document.querySelector(".reset-button");
restartBtn.addEventListener("click", restart);


