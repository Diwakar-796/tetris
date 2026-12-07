const r = require("raylib");

const drawGrid = (grid, size, window) => {
  drawHorizontalLines(grid, size, window);
  drawVerticalLines(grid, size, window);
};

const drawHorizontalLines = (grid, size, window) => {
  for (let row = 0; row <= grid.rows; row++) {
    const startPos = { x: 0, y: row * size };
    const endPos = { x: size * grid.cols, y: row * size };
    r.DrawLineEx(startPos, endPos, 1, { r: 28, g: 32, b: 43, a: 255 });
  }
};

const drawVerticalLines = (grid, size, window) => {
  for (let col = 0; col <= grid.cols; col++) {
    const startPos = { x: col * size, y: 0 };
    const endPos = { x: col * size, y: size * grid.rows };
    r.DrawLineEx(startPos, endPos, 1, { r: 28, g: 32, b: 43, a: 255 });
  }
};

module.exports = { drawGrid };
