const boxes = document.querySelectorAll('.box');
const statusMessage = document.querySelector('.status-message');
const restartButton = document.getElementById('restartButton');

let turnO = true;
let gameActive = true;
const WINNING_COMBINATIONS = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

function updateStatus() {
    if (gameActive) statusMessage.textContent = `Turn: ${turnO ? '0' : 'X'}`;
}

function checkWinner() {
    for (const combo of WINNING_COMBINATIONS) {
        const [a, b, c] = combo;
        const v1 = boxes[a].innerText;
        if (v1 && v1 === boxes[b].innerText && v1 === boxes[c].innerText) {
            statusMessage.textContent = `Player ${v1} wins!`;
            gameActive = false;
            boxes.forEach(bx => bx.disabled = true);
            return true;
        }
    }
    return false;
}

function handleBoxClick(e) {
    const box = e.target;
    if (!gameActive || box.disabled) return;
    box.innerText = turnO ? '0' : 'X';
    box.disabled = true;
    if (checkWinner()) return;
    if (Array.from(boxes).every(b => b.innerText !== '')) {
        statusMessage.textContent = "It's a draw!";
        gameActive = false;
        return;
    }
    turnO = !turnO;
    updateStatus();
}

function resetGame() {
    boxes.forEach(bx => {
        bx.innerText = '';
        bx.disabled = false;
    });
    turnO = true;
    gameActive = true;
    statusMessage.textContent = '';
    updateStatus();
}

boxes.forEach(box => box.addEventListener('click', handleBoxClick));
restartButton.addEventListener('click', resetGame);

updateStatus();

