const r = require("raylib");
const { createGame } = require("./game.js");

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

  const speed = size * 0.25;

  const game = createGame(window, size, speed);

  createWindow(window);

  return { game };
};

const update = (world) => {
  const { game, cf } = world;

  game.update(cf);
};

const draw = (world) => {
  r.BeginDrawing();
  r.ClearBackground({ r: 18, g: 20, b: 28, a: 255 });

  world.game.draw();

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
