//Make sure keydown only works at the beginning
let start = 0;

//Prevents clicks if animation is running
let animationRunning = false;

//Arrays
let numberArray = [];
let userArray = [];

//Sounds
let blueSound = new Audio("./sounds/blue.mp3");
let greenSound = new Audio("./sounds/green.mp3");
let redSound = new Audio("./sounds/red.mp3");
let yellowSound = new Audio("./sounds/yellow.mp3");
let wrongSound = new Audio("./sounds/wrong.mp3");

//create sequence
function sequence() {
  animationRunning = true;

  numberArray.push(Math.floor(Math.random() * 4));

  //Button blink
  for (let i = 0; i < numberArray.length; i++) {
    setTimeout(function () {
      $("button")
        .eq(numberArray[i])
        .fadeOut(200)
        .fadeIn(200, function () {
          if (i === numberArray.length - 1) {
            animationRunning = false;
          }
        });
    }, i * 500);
  }
}

//Start Game
$(document).keydown(function (e) {
  if (start === 0) {
    if (e.code === "Space") e.preventDefault();
    $("h1").html("Good luck!!!");
    numberArray = [];
    userArray = [];
    sequence();
    start = 1;
  }
});

//Stores user clicks in array
$("button").click(function () {
  if (start === 1 && !animationRunning) {
    const clickedIndex = $(this).index();
    userArray.push(clickedIndex);
    $(this).fadeOut(50).fadeIn(50);

    playSound(clickedIndex);

    sequenceCheck();
  }
});

//Check sequence
function sequenceCheck() {
  const currentStep = userArray.length - 1;

  //Checks every click
  if (userArray[currentStep] !== numberArray[currentStep]) {
    $("h1").html("Game Over!!!<br>Press any key to restart");
    start = 0;
    userArray = [];
    playSound();
    return;
  }

  //Checks finished sequence
  if (userArray.length === numberArray.length) {
    userArray = [];
    setTimeout(sequence, 700);
  }
}

function playSound(sound) {
  switch (sound) {
    case 0:
      greenSound.play();
      break;
    case 1:
      redSound.play();
      break;
    case 2:
      blueSound.play();
      break;
    case 3:
      yellowSound.play();
      break;
    default:
      wrongSound.play();
      break;
  }
}
