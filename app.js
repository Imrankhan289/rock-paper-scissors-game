// SCORE
let userScore = 0;
let compScore = 0;

// ACCESS ALL HTML ELEMENTS
const choices = document.querySelectorAll(".choice");
const countUserScore = document.querySelector("#user-score");
const countCompScore = document.querySelector("#comp-score");
const msg = document.querySelector("#msg");

// FUNCTION FOR SHOW WINNER
const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userScore++;
    countUserScore.innerText = userScore;
    msg.innerText = `You win🥇 ${userChoice.toUpperCase()} beats ${compChoice.toUpperCase()}`;
    msg.style.background = "green";
  } else {
    compScore++;
    countCompScore.innerText = compScore;
    msg.innerText = `You lose😞 ${compChoice.toUpperCase()} beats ${userChoice.toUpperCase()}`;
    msg.style.background = "red";
  }
};

// FUNCTION FOR GENERATE COMPUTER CHOICE
const genCompChoice = () => {
  const options = ["rock", "paper", "scissor"];
  const randomIdx = Math.floor(Math.random() * 3);
  return options[randomIdx];
};

// FUNCTION FOR DRAW GAME
const drawGame = (userChoice) => {
  msg.innerText = `Draw🤝 Both choose ${userChoice}`;
  msg.style.background = "#081b31";
};

// FUNCTION FOR OVERALL GAME LOGIC / DEFINITION OF GAME
const playGame = (userChoice) => {
  const compChoice = genCompChoice();

  if (userChoice === compChoice) {
    drawGame(userChoice);
  } else {
    let userWin;
    if (userChoice === "rock") {
      userWin = compChoice === "scissor";
    } else if (userChoice === "paper") {
      userWin = compChoice === "rock";
    } else {
      userWin = compChoice === "paper";
    }
    showWinner(userWin, userChoice, compChoice);
  }
};

// HERE WE GET USERCHOICE
choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});
