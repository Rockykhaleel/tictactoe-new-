const cells = document.querySelectorAll(".cell");
const reset = document.getElementById("reset");
const message = document.getElementById("game-message");
let turn = "O";
let isGameActive = true;

const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8], //row
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8], //column
  [0, 4, 8],
  [2, 4, 6], //diagonals
];

function checkWinner() {
  for (let combo of winningCombinations) {
    const [a, b, c] = combo;
    if (
      cells[a].innerText &&
      cells[a].innerText === cells[b].innerText &&
      cells[a].innerText === cells[c].innerText
    ) {
      isGameActive = false;
      message.innerText = `player ${cells[a].innerText} wins`;
      cells.forEach((cell) => (cell.disabled = true));
      return;
    }
  }
  if ([...cells].every((cell) => cell.innerText)) {
    isGameActive = false;
    message.innerText = "its a draw";
  }
}
function handleClick(e) {
  if (
    !isGameActive ||
    e.target.innerText ||
    e.target.classList.contains("disabled")
  )
    return;
  e.target.innerText = turn;
  e.target.disabled = true;
  checkWinner();
  if (isGameActive) {
    turn = turn === "X" ? "O" : "X";
    message.innerText = `player ${turn}'s turn`;
  }
}
function resetGame() {
  cells.forEach((cell) => {
    cell.innerText = "";
    cell.disabled = false;
  });
  turn = "X";
  isGameActive = true;
  message.innerText = `player X's turn`;
}

cells.forEach((cell) => cell.addEventListener("click", handleClick));
reset.addEventListener("click", resetGame);

message.innerText = "Player X's turn";
