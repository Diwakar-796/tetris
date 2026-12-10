const r = require("raylib");
const { drawGrid } = require("./grid.js");
const {
  getEmptyBoard,
  updateBoard,
  drawBoard,
  isRowFull,
} = require("./board.js");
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

  const size = 50;

  const grid = {
    rows: window.height / size,
    cols: window.width / size,
  };

  const speed = 20;

  const board = getEmptyBoard(grid.rows, grid.cols);

  const row = 0;
  const col = Math.floor(grid.cols / 2) - 1;
  const initPos = { row, col };
  const block = getRandomBlock(row, col);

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

  if (board[0].some((n) => n.state)) world.isGameOver = true;

  if (r.IsKeyPressed(r.KEY_R)) {
    world.board = getEmptyBoard(grid.rows, grid.cols);
    world.block = getRandomBlock(initPos.row, initPos.col);
    world.isGameOver = false;
    return;
  }

  if (world.isGameOver) return;

  if (r.IsKeyPressed(r.KEY_SPACE)) world.isPause = !world.isPause;
  if (world.isPause) return;

  world.board = isRowFull(board);
  world.block = updateBlock(cf, speed, block, board);

  if (!shouldMoveDown(block, board)) {
    world.board = updateBoard(block, board);
    world.block = getRandomBlock(initPos.row, initPos.col);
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

  drawBoard(board, size);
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
