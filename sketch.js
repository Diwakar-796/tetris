const r = require("raylib");
const { drawGrid } = require("./grid.js");
const {
  getEmptyMatrix,
  updateMatrix,
  drawMatrix,
  isRowFull,
} = require("./matrix.js");
const {
  getRandomBlock,
  updateBlock,
  drawBlock,
  shouldMoveDown,
} = require("./block.js");

const createWindow = (window) => {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(window.width, window.height, window.title);
  r.SetTargetFPS(window.fps);
};

const setup = () => {
  const window = {
    width: 500,
    height: 750,
    fps: 60,
    title: "tetris",
  };

  const grid = {
    rows: 15,
    cols: 10,
  };

  const size = 50;

  const speed = 20;

  const matrix = getEmptyMatrix(grid.rows, grid.cols);

  const row = 0;
  const col = Math.floor(grid.cols / 2) - 1;
  const block = getRandomBlock(row, col);

  const isGameOver = false;

  createWindow(window);

  const world = {
    window,
    size,
    grid,
    speed,
    matrix,
    row,
    col,
    block,
    isGameOver,
  };
  return world;
};

const update = (world) => {
  const { speed, grid, matrix, block, row, col, cf } = world;

  if (r.IsKeyPressed(r.KEY_R)) {
    world.matrix = getEmptyMatrix(grid.rows, grid.cols);
    world.block = getRandomBlock(row, col);
    world.isGameOver = false;
    return;
  }

  if (world.isGameOver) return;

  if (r.IsKeyPressed(r.KEY_SPACE)) world.isPause = !world.isPause;
  if (world.isPause) return;

  world.matrix = isRowFull(matrix);

  world.block = updateBlock(cf, speed, block, matrix);
  if (!shouldMoveDown(block, matrix)) {
    world.matrix = updateMatrix(block, matrix);
    world.block = getRandomBlock(row, col);
  }

  if (matrix[0].some((n) => n.state)) world.isGameOver = true;
};

const drawIsGameOver = (isGameOver) => {
  if (isGameOver) {
    r.DrawText("Press R for restart", 50, 350, 40, r.RED);
    r.DrawText("Game Over", 100, 100, 40, r.RED);
  }
};

const draw = (world) => {
  const { window, size, grid, matrix, block } = world;

  r.BeginDrawing();
  r.ClearBackground({ r: 18, g: 20, b: 28, a: 255 });

  drawMatrix(matrix, size);
  drawBlock(block, size);
  drawGrid(grid, size);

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
