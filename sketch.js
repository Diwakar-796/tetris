const r = require("raylib");
const { drawGrid } = require("./grid.js");
const { createBoard } = require("./board.js");
const { createBlock, shouldMoveDown } = require("./block.js");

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

  const size = 50;

  const grid = {
    rows: window.height / size,
    cols: window.width / size,
  };

  const speed = size * 0.25;

  const board = createBoard(grid.rows, grid.cols);

  const initPos = { row: 0, col: Math.floor(grid.cols / 2) - 1 };
  const block = createBlock(initPos);

  const isGameOver = false;

  createWindow(window);

  const world = {
    window,
    size,
    grid,
    speed,
    board,
    initPos,
    block,
    isGameOver,
  };
  return world;
};

const update = (world) => {
  const { speed, grid, board, block, initPos, cf } = world;

  if (board.getBoard()[0].some((n) => n.state)) world.isGameOver = true;

  if (r.IsKeyPressed(r.KEY_R)) {
    world.board = createBoard(grid.rows, grid.cols);
    world.block = createBlock(initPos);
    world.isGameOver = false;
    return;
  }

  if (world.isGameOver) return;

  board.clearCompletedRows();
  block.update(cf, speed, board.getBoard());

  if (!shouldMoveDown(block.getBlock(), board.getBoard())) {
    board.update(block.getBlock());
    world.block = createBlock(initPos);
  }
};

const drawIsGameOver = (isGameOver) => {
  if (isGameOver) {
    r.DrawText("Press R for restart", 50, 350, 40, r.RED);
    r.DrawText("Game Over", 100, 100, 40, r.RED);
  }
};

const draw = (world) => {
  const { size, grid, board, block } = world;

  r.BeginDrawing();
  r.ClearBackground({ r: 18, g: 20, b: 28, a: 255 });

  board.draw(size);
  block.draw(size);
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
