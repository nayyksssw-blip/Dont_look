let playerScore = 0;
let computerScore = 0;

function playGame(playerChoice) {

let choices = ["rock", "paper", "scissors"];

let computerChoice =
choices[Math.floor(Math.random() * 3)];

document.getElementById("playerChoice").innerHTML =
"Player: " + playerChoice;

document.getElementById("computerChoice").innerHTML =
"Computer: " + computerChoice;

if (playerChoice == computerChoice) {

document.getElementById("result").innerHTML =
"DRAW!";

}
else if (
playerChoice == "rock" &&
computerChoice == "scissors") 
{
playerScore++;
document.getElementById("result").innerHTML =
"PLAYER WINS!";
}

else if (
playerChoice == "paper" &&
computerChoice == "rock"
) {

playerScore++;
document.getElementById("result").innerHTML =
"PLAYER WINS!";

}
else if (
playerChoice == "scissors" &&
computerChoice == "paper"
) {

playerScore++;
document.getElementById("result").innerHTML =
"PLAYER WINS!";
}
else {
computerScore++;
document.getElementById("result").innerHTML =
"COMPUTER WINS!";
}
document.getElementById("playerScore").innerHTML =
playerScore;

document.getElementById("computerScore").innerHTML =
computerScore;
}
function resetGame() {

playerScore = 0;
computerScore = 0;

document.getElementById("playerScore").innerHTML = 0;
document.getElementById("computerScore").innerHTML = 0;

document.getElementById("playerChoice").innerHTML =
"Player: -";

document.getElementById("computerChoice").innerHTML =
"Computer: -";

document.getElementById("result").innerHTML =
"Choose your weapon!";
}