const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const startBtn = document.getElementById("startAI");
const resetBtn = document.getElementById("reset");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X"; // X = humano | O = robô
let gameActive = false;
let round = 0;

const winCombos = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

// ================== UTIL ==================
function updateUI(){
  cells.forEach((c,i)=>c.textContent = board[i]);
}

function checkWinner(b){
  for (let combo of winCombos){
    const [a,b1,c] = combo;
    if (b[a] && b[a] === b[b1] && b[a] === b[c]){
      return b[a];
    }
  }
  return b.includes("") ? null : "tie";
}

// ================== MINIMAX ==================
function minimax(newBoard, isMax){
  const result = checkWinner(newBoard);
  if (result === "O") return 10;
  if (result === "X") return -10;
  if (result === "tie") return 0;

  if (isMax){
    let best = -Infinity;
    newBoard.forEach((v,i)=>{
      if (v === ""){
        newBoard[i] = "O";
        best = Math.max(best, minimax(newBoard,false));
        newBoard[i] = "";
      }
    });
    return best;
  } else {
    let best = Infinity;
    newBoard.forEach((v,i)=>{
      if (v === ""){
        newBoard[i] = "X";
        best = Math.min(best, minimax(newBoard,true));
        newBoard[i] = "";
      }
    });
    return best;
  }
}

function robotMove(){
  let bestScore = -Infinity;
  let move;

  board.forEach((v,i)=>{
    if (v === ""){
      board[i] = "O";
      let score = minimax(board,false);
      board[i] = "";
      if (score > bestScore){
        bestScore = score;
        move = i;
      }
    }
  });

  board[move] = "O";
  updateUI();

  let res = checkWinner(board);
  if (res){
    finishGame(res);
  } else {
    currentPlayer = "X";
  }
}

// ================== GAME FLOW ==================
function finishGame(res){
  gameActive = false;
  if (res === "tie") statusText.textContent = "Empate!";
  else if (res === "X") statusText.textContent = "Humano venceu!";
  else statusText.textContent = "Robô venceu!";
}

cells.forEach(cell=>{
  cell.addEventListener("click", ()=>{
    const i = cell.dataset.index;
    if (!gameActive || currentPlayer !== "X" || board[i] !== "") return;

    board[i] = "X";
    updateUI();

    let res = checkWinner(board);
    if (res){
      finishGame(res);
    } else {
      currentPlayer = "O";
      setTimeout(robotMove, 300); // atraso visual
    }
  });
});

// ================== BUTTONS ==================
startBtn.onclick = ()=>{
  board.fill("");
  updateUI();
  gameActive = true;
  round++;

  currentPlayer = (round % 2 === 0) ? "O" : "X";
  statusText.textContent = `Rodada ${round} - ${currentPlayer === "X" ? "Humano" : "Robô"} começa`;

  if (currentPlayer === "O"){
    setTimeout(robotMove, 300);
  }
};

resetBtn.onclick = ()=>{
  board.fill("");
  updateUI();
  gameActive = false;
  statusText.textContent = "Jogo resetado";
};
