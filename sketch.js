const r = require("raylib");
const { drawGrid } = require("./grid.js");
const { getEmptyMatrix, updateMatrix, drawMatrix } = require("./matrix.js");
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

  const grid = {
    rows: 10,
    cols: 10,
  };

  const size = window.width / grid.rows;

  const speed = 20;
  const matrix = getEmptyMatrix(grid.rows, grid.cols);

  const block = {
    shape: [[1, 1, 1, 1]],
    row: 0,
    col: 4,
  };

  const isPause = false;
  const isGameOver = false;

  createWindow(window);

  const world = {
    window,
    size,
    grid,
    speed,
    matrix,
    block,
    isPause,
    isGameOver,
  };
  return world;
};

const update = (world) => {
  const { speed, matrix, block, cf } = world;

  if (world.isGameOver) return;

  if (r.IsKeyPressed(r.KEY_P) || r.IsKeyPressed(r.KEY_SPACE)) {
    world.isPause = !world.isPause;
  }
  if (world.isPause) return;

  world.block = updateBlock(cf, speed, block, matrix);
  if (!shouldMoveDown(block, matrix)) {
    world.matrix = updateMatrix(block, matrix);

    world.block = {
      shape: [[1, 1, 1]],
      row: 0,
      col: 4,
    };
  }

  if (matrix[0].some((n) => n)) world.isGameOver = true;
};

const drawIsGameOver = (isGameOver) => {
  if (isGameOver) r.DrawText("Game Over", 100, 100, 40, r.BLACK);
};

const draw = (world) => {
  const { window, size, grid, matrix, block } = world;

  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  drawMatrix(matrix, size);
  drawBlock(block, size);
  drawGrid(grid, size, window);

  drawIsGameOver(world.isGameOver);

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
