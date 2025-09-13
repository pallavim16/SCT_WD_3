const cells = document.querySelectorAll('[data-cell]');
const board = document.getElementById('board');
const statusText = document.getElementById('status');
const restartBtn = document.getElementById('restartBtn');

let currentPlayer = 'X';
let gameActive = true;
let boardState = ["", "", "", "", "", "", "", "", ""];

const WINNING_COMBINATIONS = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6],
];

function startGame() {
  cells.forEach((cell, index) => {
    cell.addEventListener('click', () => handleClick(cell, index), { once: true });
  });
  updateStatus();
}

function handleClick(cell, index) {
  if (!gameActive || boardState[index] !== "") return;

  boardState[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer);

  if (checkWin(currentPlayer)) {
    statusText.textContent = `Player ${currentPlayer} Wins!`;
    gameActive = false;
    return;
  }

  if (boardState.every(cell => cell !== "")) {
    statusText.textContent = `It's a Draw!`;
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  updateStatus();
}

function updateStatus() {
  statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

function checkWin(player) {
  return WINNING_COMBINATIONS.some(combination => {
    return combination.every(index => boardState[index] === player);
  });
}

function restartGame() {
  currentPlayer = 'X';
  gameActive = true;
  boardState = ["", "", "", "", "", "", "", "", ""];
  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove('X');
    cell.classList.remove('O');
  });
  startGame();
}

restartBtn.addEventListener('click', restartGame);

// Initialize the game
startGame();
