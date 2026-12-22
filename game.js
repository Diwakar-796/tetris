const r = require("raylib");
const { createGrid } = require("./grid.js");
const { createBoard } = require("./board.js");
const { createBlock, shouldMoveDown } = require("./block.js");

const createGame = (window, size, speed) => {
  const grid = createGrid(window, size);
  const { rows: gridRows, cols: gridCols } = grid.getGrid();

  let board = createBoard(gridRows, gridCols);

  const initPos = { row: 0, col: Math.floor(gridCols / 2) - 1 };
  let block = createBlock(initPos);

  let isGameOver = false;

  return {
    update: function (cf) {
      const boardData = board.getBoard();

      if (boardData[0].some((n) => n.state)) isGameOver = true;

      if (r.IsKeyPressed(r.KEY_R)) {
        board = createBoard(gridRows, gridCols);
        block = createBlock(initPos);
        isGameOver = false;
        return;
      }

      if (isGameOver) return;

      board.clearCompletedRows();
      block.update(cf, speed, boardData);

      if (!shouldMoveDown(block.getBlock(), boardData)) {
        board.update(block.getBlock());
        block = createBlock(initPos);
      }
    },

    draw: function () {
      board.draw(size);
      block.draw(size);
      grid.draw(grid, size);

      if (isGameOver) {
        r.DrawText("Press R for restart", 50, 350, 40, r.RED);
        r.DrawText("Game Over", 100, 100, 40, r.RED);
      }
    },
  };
};

module.exports = { createGame };
