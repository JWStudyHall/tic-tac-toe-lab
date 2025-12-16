/*-------------------------------- Constants --------------------------------*/

/*---------------------------- Variables (state) ----------------------------*/
let board;
let turn;
let winner;
let tie;
/*------------------------ Cached Element References ------------------------*/
const squareEls = document.querySelectorAll(".sqr");
const messageEl = document.querySelector("#message");
const resetBtnEl = document.querySelector("#reset");

/*-------------------------------- Functions --------------------------------*/
const render = () => {
  console.log("This is the render function");
  updateBoard();
  updateMessage();
};
const updateBoard = () => {
  board.forEach((cellValue, index) => {
    const square = squareEls[index];
    square.textContent = cellValue;
  });
};

const updateMessage = () => {
  if (!winner && !tie) {
    messageEl.textContent = ` It is now ${turn}'s turn!`;
  } else if (!winner && tie === true) {
    messageEl.textContent = "Cats Tie!";
  } else {
    messageEl.textContent = `${turn} Wins!`;
  }
};

const placePiece = (index) => {
  board[index] = turn;
};
const checkForWinner = () => {
  winningCombos.forEach((combo) => {
    const firstIndex = combo[0];
    const secondIndex = combo[1];
    const thirdIndex = combo[2];
    const firstValue = board[firstIndex];
    const secondValue = board[secondIndex];
    const thirdValue = board[thirdIndex];
    if (
      firstValue !== "" &&
      firstValue === secondValue &&
      firstValue === thirdValue
    ) {
      winner = true;
    }
  });
};

const checkForTie = () => {
  if (winner) {
    return;
  }
  if (!board.includes("")) {
    tie = true;
  }
};
const winningCombos = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [6, 4, 2],
];
const switchPlayerTurn = () => {
  if (winner) {
    return;
  }
  if (turn === "X") {
    turn = "O";
  } else {
    turn = "X";
  }
};
const handleClick = (event) => {
  const squareIndex = Number(event.target.id);
  if (board[squareIndex] || winner) {
    return; //if you click a square with something or theres a winner you can't do more
  }
  placePiece(squareIndex);
  checkForWinner();
  checkForTie();
  switchPlayerTurn();
  render();
};
// const resetButton = () => {};
const init = () => {
  board = ["", "", "", "", "", "", "", "", ""];
  turn = "X";
  winner = false;
  tie = false;

  render();
};
init();
/*----------------------------- Event Listeners -----------------------------*/
squareEls.forEach((square) => {
  square.addEventListener("click", handleClick);
});

resetBtnEl.addEventListener("click", init);
