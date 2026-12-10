const r = require("raylib");

const drawGrid = (grid, size) => {
  drawHorizontalLines(grid, size);
  drawVerticalLines(grid, size);
};

const drawHorizontalLines = (grid, size) => {
  for (let i = 0; i <= grid.rows; i++) {
    const startPos = { x: 0, y: i * size };
    const endPos = { x: size * grid.cols, y: i * size };
    r.DrawLineEx(startPos, endPos, 1, { r: 28, g: 32, b: 43, a: 255 });
  }
};

const drawVerticalLines = (grid, size) => {
  for (let i = 0; i <= grid.cols; i++) {
    const startPos = { x: i * size, y: 0 };
    const endPos = { x: i * size, y: size * grid.rows };
    r.DrawLineEx(startPos, endPos, 1, { r: 28, g: 32, b: 43, a: 255 });
  }
};

module.exports = { drawGrid };
