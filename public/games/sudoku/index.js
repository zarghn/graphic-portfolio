let resetBtn = document.querySelector(".reset");
console.log(resetBtn);
resetBtn.addEventListener("click", function () {
  console.log("Reset button clicked");
});

let puzzles = {
  easy: [
    {
      board: [
        [0, 2, 0, 0, 0, 6, 0, 0, 0],
        [0, 0, 0, 6, 0, 0, 0, 0, 3],
        [0, 7, 4, 0, 8, 0, 0, 0, 0],
        [0, 0, 6, 0, 0, 3, 0, 0, 2],
        [0, 8, 0, 0, 4, 0, 1, 1, 0],
        [6, 0, 0, 5, 0, 0, 0, 0, 0],
        [0, 2, 0, 0, 1, 5, 7, 8, 0],
        [5, 0, 0, 0, 0, 9, 0, 0, 0],
        [0, 0, 0, 0, 7, 0, 0, 4, 0],
      ],
      solution: [
        [1, 2, 6, 4, 3, 7, 9, 5, 8],
        [8, 9, 5, 6, 2, 1, 4, 7, 3],
        [3, 7, 4, 9, 8, 5, 1, 2, 6],
        [4, 5, 7, 1, 9, 3, 8, 6, 2],
        [9, 8, 3, 2, 4, 6, 5, 1, 7],
        [6, 1, 2, 5, 7, 8, 3, 9, 4],
        [2, 6, 9, 3, 1, 4, 7, 8, 5],
        [5, 4, 1, 7, 6, 9, 2, 3, 0],
        [7, 3, 8, 8, 5, 2, 6, 4, 1],
      ],
    },
  ],
  medium: [
    {
      board: [
        [0, 0, 0, 0, 0, 0, 0, 1, 2],
        [0, 0, 0, 0, 3, 5, 0, 0, 0],
        [0, 0, 0, 6, 0, 0, 0, 7, 0],
        [7, 0, 0, 0, 0, 0, 3, 0, 0],
        [0, 0, 0, 4, 0, 0, 8, 0, 0],
        [1, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 1, 2, 0, 0, 0, 0],
        [0, 8, 0, 0, 0, 0, 0, 4, 0],
        [0, 5, 0, 0, 0, 0, 6, 0, 0],
      ],
      solution: [
        [6, 7, 3, 8, 9, 4, 5, 1, 2],
        [9, 1, 2, 7, 3, 5, 4, 8, 6],
        [8, 4, 5, 6, 1, 2, 9, 7, 3],
        [7, 9, 8, 2, 6, 1, 3, 5, 4],
        [5, 2, 6, 4, 7, 3, 8, 9, 1],
        [1, 3, 4, 5, 8, 9, 2, 6, 7],
        [4, 6, 9, 1, 2, 8, 7, 3, 5],
        [2, 8, 7, 3, 5, 6, 1, 4, 9],
        [3, 5, 1, 9, 4, 7, 6, 2, 8],
      ],
    },
  ],
  hard: [
    {
      board: [
        [0, 2, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 6, 0, 0, 0, 0, 3],
        [0, 7, 4, 0, 8, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 3, 0, 0, 2],
        [0, 8, 0, 0, 4, 0, 0, 1, 0],
        [6, 0, 0, 5, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 1, 0, 7, 8, 0],
        [5, 0, 0, 0, 0, 9, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 4, 0],
      ],
      solution: [
        [1, 2, 6, 4, 3, 7, 9, 5, 8],
        [8, 9, 5, 6, 2, 1, 4, 7, 3],
        [3, 7, 4, 9, 8, 5, 1, 2, 6],
        [4, 5, 7, 1, 9, 3, 8, 6, 2],
        [9, 8, 3, 2, 4, 6, 5, 1, 7],
        [6, 1, 2, 5, 7, 8, 3, 9, 4],
        [2, 6, 9, 3, 1, 4, 7, 8, 5],
        [5, 4, 1, 7, 6, 9, 2, 3, 0],
        [7, 3, 8, 8, 5, 2, 6, 4, 1],
      ],
    },
  ],
};

let board = puzzles.easy[0].board;
let solution = puzzles.easy[0].solution;

let rows = document.querySelectorAll("#sodoku-board tr");
let selectedCell = null;

rows.forEach(function (tr, r) {
  // if (board[r] === undefined) return;
  let cells = tr.querySelectorAll("td");
  cells.forEach(function (td, c) {
    td.dataset.row = r;
    td.dataset.col = c;
    if (board[r][c] !== 0) {
      td.textContent = board[r][c];
    }

    td.addEventListener("click", function () {
      if (selectedCell !== null) {
        selectedCell.style.backgroundColor = "";
      }
      selectedCell = td;
      td.style.backgroundColor = "#cfa25e";
    });
  });
});

let numberBtns = document.querySelectorAll(".numbers button");
numberBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    if (selectedCell == null) return;
    let r = selectedCell.dataset.row;
    let c = selectedCell.dataset.col;
    if (board[r][c] !== 0) return;
    selectedCell.textContent = btn.textContent;
  });
});

let eraseBtn = document.querySelector(".erase");

eraseBtn.addEventListener("click", function () {
  if (selectedCell == null) return;
  let r = selectedCell.dataset.row;
  let c = selectedCell.dataset.col;
  if (board[r][c] !== 0) return;
  selectedCell.textContent = "";
});

resetBtn.addEventListener("click", function () {
  document.querySelector('main').style.backgroundColor = ''
  rows.forEach(function (tr, r) {
    if (board[r] === undefined) return;
    let cells = tr.querySelectorAll("td");
    cells.forEach(function (td, c) {
      td.dataset.row = r;
      td.dataset.col = c;
      if (board[r][c] == 0) {
        td.textContent = "";
      }
    });
  });
});

let checkBtn = document.querySelector(".check");

checkBtn.addEventListener("click", function () {
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      let td = document.querySelector(`[data-row="${r}"][data-col="${c}"]`);
      if (td.textContent.trim() === "") {
        alert("COMPLETE IT DUDE !");
        return;
      }
    }
  }
  let isCorrect = true;

  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      let td = document.querySelector(`[data-row="${r}"][data-col="${c}"]`);
      if (parseInt(td.textContent) !== solution[r][c]) {
        isCorrect = false;
      }
    }
  }
  if (isCorrect === true) {
    document.querySelector("main").style.backgroundColor = "#007a41";
  } else {
    document.querySelector("main").style.backgroundColor = "#b90000";
  }
});

let levelBts = document.querySelectorAll(".levels h3");

levelBts.forEach(function (btn) {
  btn.addEventListener("click", function () {
    if (btn.textContent === ">easy<") {
      let puzzle = changePuzzle(45);
      board = puzzle.board;
      solution = puzzle.solution;
      renderboard();
       document.querySelector('main').style.backgroundColor = ''
    }
    if (btn.textContent === ">medium<") {
      let puzzle = changePuzzle(55);
      board = puzzle.board;
      solution = puzzle.solution;
      renderboard();
       document.querySelector('main').style.backgroundColor = ''
    }
    if (btn.textContent === ">hard<") {
      let puzzle = changePuzzle(65);
      board = puzzle.board;
      solution = puzzle.solution;
      renderboard();
       document.querySelector('main').style.backgroundColor = ''
    }
  });
});

function renderboard() {
  rows.forEach(function (tr, r) {
    let cells = tr.querySelectorAll("td");
    cells.forEach(function (td, c) {
      td.textContent = "";
      if (board[r][c] !== 0) {
        td.textContent = board[r][c];
      }
    });
  });
}
let initialPuzzle = changePuzzle(35);
board = initialPuzzle.board;
solution = initialPuzzle.solution;
renderboard();

function isValid(board, row, col, num) {
  for (let c = 0; c < 9; c++) {
    if (board[row][c] === num) {
      return false;
    }
  }
  for (let r = 0; r < 9; r++) {
    if (board[r][col] === num) {
      return false;
    }
  }

  let boxRow = Math.floor(row / 3) * 3;
  let boxCol = Math.floor(col / 3) * 3;
  for (let r = boxRow; r < boxRow + 3; r++) {
    for (let c = boxCol; c < boxCol + 3; c++) {
      if (board[r][c] === num) {
        return false;
      }
    }
  }
  return true;
}
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    let temp = array[i];
    array[i] = array[j];
    array[j] = temp;
  }
  return array;
}

function fill(board, index) {
  if (index === 81) {
    return true;
  }
  let row = Math.floor(index / 9);
  let col = index % 9;
  if (board[row][col] !== 0) {
    return fill(board, index + 1);
  }
  let numbers = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  for (let num of numbers) {
    if (isValid(board, row, col, num)) {
      board[row][col] = num;
      if (fill(board, index + 1)) {
        return true;
      }
      board[row][col] = 0;
    }
  }
  return false;
}

function changePuzzle(emptyyy) {
  let solution = [];
  for (let i = 0; i < 9; i++) {
    solution.push([0, 0, 0, 0, 0, 0, 0, 0, 0]);
  }
  fill(solution, 0);

  let board = [];
  for (let i = 0; i < 9; i++) {
    board.push([...solution[i]]);
  }

  let removed = 0;
  while (removed < emptyyy) {
    let row = Math.floor(Math.random() * 9);
    let col = Math.floor(Math.random() * 9);
    if (board[row][col] !== 0) {
      board[row][col] = 0;
      removed++;
    }
  }
  return { board, solution };
}
