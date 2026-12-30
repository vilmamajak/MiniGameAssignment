//Hämta HTML element
const nameInput=document.getElementById("nameInput");
const startButton=document.getElementById("startButton");
const restartButton=document.getElementById("restartButton");
const round=document.getElementById("round");
const score=document.getElementById("score");
const randomNumber=document.getElementById("randomNumber");
const message=document.getElementById("message");
const higherButton=document.getElementById("higherButton");
const lowerButton=document.getElementById("lowerButton");
const submitButton=document.getElementById("submitScore");
const statusText=document.getElementById("status");

//Variabler för spelstatus
let state = "ready";
let points = 0;
let currentRound = 0;
let currentNumber = 0;
submitButton.hidden = true;

submitButton.addEventListener("click", () => {
  submitButton.disabled = true;
  statusText.innerText= "Skickar in...";
  let success = submitScore(nameInput.value, points);
  if (success) {
    statusText.innerText= "Dina poäng har skickats in!";
  }
});

//Starta spelet när man klickar start och har fyllt i namn
startButton.addEventListener("click",() => {
  if (nameInput.value.trim() === "") {
    message.innerText = "Ange ditt namn!";
    return;
  }

  //När namn är ifyllt händer detta
  state = "playing";
  points = 0;
  score.innnerText = "Poäng: " + points;
  currentRound = 1
  round.innerText = "Runda: " + currentRound + "/10";
  currentNumber = Math.floor(Math.random() * 100) +1;
  randomNumber.innerText = "Siffra: " + currentNumber;
  message.innerText = "Gissa om nästa siffra blir högre eller lägre!"
});

//Höger knapp
higherButton.addEventListener("click",() => {
  if (state !== "playing") {
    return;
  }
  //Slumpmässign nästa nummer
  const nextNumber = Math.floor(Math.random() * 100) +1;
  //Jämför nummer
  if (nextNumber > currentNumber) {
  points++
  message.innerText = "Rätt! Nästa nummer är " + nextNumber;
  } else {
    message.innerText = "Fel! Nästa nummer är " + nextNumber;
  }

  //Nu blir nästa nummer currentNumber
  currentNumber = nextNumber;
  randomNumber.innerText = "Siffra: " + currentNumber;
  score.innerText = "Poäng: " + points;

  //Hur rundan ökar
  if(currentRound === 10) {
    state = "finished";
    message.innerText += ". Spelet är slut! Poäng: " + points;
    submitButton.hidden = false;
  } else {
    currentRound++;
    round.innerText = "Runda: " + currentRound + "/10";
  }
});

//Lägre knapp - samma struktur som ovan
lowerButton.addEventListener("click",() => {
  if(state !== "playing") {
    return;
  }
  const nextNumber = Math.floor(Math.random() * 100) +1;
  if (nextNumber < currentNumber) {
    points++;
    message.innerText = "Rätt! Nästa nummer är " + nextNumber;
  } else {
    message.innerText = "Fel! Nästa nummer är " + nextNumber;
  }
  currentNumber = nextNumber;
  randomNumber.innerText = "Siffra: " + currentNumber;
  score.innerText = "Poäng: " + points;

  if(currentRound === 10) {
    state = "finished";
    message.innerText += ". Spelet är slut! Poäng: " + points;
    submitButton.hidden = false;
  } else {
    currentRound++;
    round.innerText = "Runda: " + currentRound + "/10";
  }
});

//Starta om knapp
restartButton.addEventListener("click",() => {
  state = "ready";
  points = 0;
  score.innerText = "Poäng: 0";
  currentRound = 0;
  round.innerText = "Runda: 0/10";
  currentNumber = 0;
  randomNumber.innerText = "Siffra: ?";
  message.innerText = "Spelet nollställt.";
  submitButton.hidden = true;
  submitButton.disabled = false;
  statusText.innerText = "";
});

