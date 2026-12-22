const r = require("raylib");

const getEmptyArray = (length) =>
  Array.from({ length }, () => ({
    state: false,
    color: r.BLACK,
  }));

const getEmptyBoard = (rows, cols) =>
  Array.from({ length: rows }, () => getEmptyArray(cols));

const clearCompletedRows = (board) => {
  for (let i = board.length - 1; i >= 0; i--) {
    if (board[i].every((cell) => cell.state)) {
      board.splice(i, 1);
      board.unshift(getEmptyArray(board[0].length));
    }
  }

  return board;
};

const updateBoard = (block, board) => {
  const { shape, row, col } = block;

  shape.map((shapeRow, i) =>
    shapeRow.map((cell, j) => {
      if (cell) board[row + i][col + j] = { state: true, color: block.color };
    }),
  );

  return board;
};

const drawBoard = (board, size) => {
  board.forEach((row, i) =>
    row.forEach((cell, j) => {
      if (cell.state) {
        const rec = {
          x: j * size,
          y: i * size,
          width: size,
          height: size,
        };

        r.DrawRectangleRec(rec, board[i][j].color);
      }
    }),
  );
};

module.exports = {
  getEmptyArray,
  getEmptyBoard,
  updateBoard,
  drawBoard,
  clearCompletedRows,
};
