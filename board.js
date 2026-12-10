const r = require("raylib");

const getEmptyArray = (range) => {
  const arr = [];
  for (let i = 0; i < range; i++) {
    arr.push({ state: false, color: r.BLACK });
  }

  return arr;
};

const getEmptyBoard = (rows, cols) => {
  const board = [];
  for (let i = 0; i < rows; i++) {
    board.push(getEmptyArray(cols));
  }

  return board;
};

const isRowFull = (board) => {
  let i = 0;
  while (i < board.length) {
    if (board[i].every((n) => n.state)) {
      board.splice(i, 1);
      board.unshift(getEmptyArray(board[0].length));
      i--;
      continue;
    }
    i++;
  }

  return board;
};

const updateBoard = (block, board) => {
  const { shape, row, col } = block;

  for (let i = 0; i < shape.length; i++) {
    for (let j = 0; j < shape[i].length; j++) {
      if (shape[i][j] === 1) {
        board[row + i][col + j] = { state: true, color: block.color };
      }
    }
  }

  return board;
};

const drawBoard = (board, size) => {
  for (let col = 0; col < board.length; col++) {
    for (let row = 0; row < board[0].length; row++) {
      if (board[col][row].state) {
        const rec = {
          x: row * size,
          y: col * size,
          width: size,
          height: size,
        };

        r.DrawRectangleRec(rec, board[col][row].color);
      }
    }
  }
};

module.exports = {
  getEmptyArray,
  getEmptyBoard,
  updateBoard,
  drawBoard,
  isRowFull,
};
