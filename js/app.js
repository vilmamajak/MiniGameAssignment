const nameInput=document.getElementById("nameInput");
const startButton=document.getElementById("startButton");
const restartButton=document.getElementById("restartButton");
const round=document.getElementById("round");
const score=document.getElementById("score");
const randomNumber=document.getElementById("randomNumber");
const message=document.getElementById("message");
const higherButton=document.getElementById("higherButton");
const lowerButton=document.getElementById("lowerButton");

let state = "ready";
let points = 0;
let currentRound = 0;
let currentNumber = 0;

startButton.addEventListener("click",() => {
  if (nameInput.value.trim() === "") {
    message.innerText = "Ange ditt namn!";
    return;
  }

  state = "playing";
  points = 0;
  currentRound = 1
  currentNumber = Math.floor(Math.random() * 100) +1;
  




})
