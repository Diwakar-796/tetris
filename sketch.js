const r = require("raylib");
const { getEmptyMatrix, updateMatrix, drawMatrix } = require("./matrix.js");
const { drawGrid } = require("./grid.js");
const { updateBlock, drawBlock, shouldMoveDown } = require("./block.js");

const createWindow = (window) => {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(window.width, window.height, window.title);
  r.SetTargetFPS(window.fps);
};

const setup = () => {
  const window = {
    width: 500,
    height: 500,
    fps: 60,
    title: "tetris",
  };

  const size = 50;
  const grid = {
    rows: 10,
    cols: 10,
  };

  const speed = 20;
  const matrix = getEmptyMatrix(grid.rows, grid.cols);
  matrix[8][6] = true;
  matrix[7][6] = true;

  const block = {
    shape: [
      [0, 1, 1],
      [1, 1, 0],
    ],
    row: 0,
    col: 4,
  };

  createWindow(window);

  const world = { window, size, grid, speed, matrix, block };
  return world;
};

const update = (world) => {
  const { speed, matrix, block, cf } = world;

  world.block = updateBlock(cf, speed, block, matrix);
  if (!shouldMoveDown(block, matrix)) {
    updateMatrix(block, matrix);

    world.block = {
      shape: [
        [0, 1, 1],
        [1, 1, 0],
      ],
      row: 0,
      col: 4,
    };
  }
};

const draw = (world) => {
  const { window, size, grid, matrix, block } = world;

  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  drawMatrix(matrix, size);
  drawBlock(block, size);
  drawGrid(grid, size, window);

  r.EndDrawing();
};

const running = () => {
  return !r.WindowShouldClose();
};

const teardown = () => {
  r.CloseWindow();
};

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
