const r = require("raylib");

const createGrid = (window, size) => {
  const grid = {
    rows: window.height / size,
    cols: window.width / size,
  };

  const drawHorizontalLines = (size) => {
    for (let i = 0; i <= grid.rows; i++) {
      const startPos = { x: 0, y: i * size };
      const endPos = { x: size * grid.cols, y: i * size };
      r.DrawLineEx(startPos, endPos, 1, { r: 28, g: 32, b: 43, a: 255 });
    }
  };

  const drawVerticalLines = (size) => {
    for (let i = 0; i <= grid.cols; i++) {
      const startPos = { x: i * size, y: 0 };
      const endPos = { x: i * size, y: size * grid.rows };
      r.DrawLineEx(startPos, endPos, 1, { r: 28, g: 32, b: 43, a: 255 });
    }
  };

  return {
    getGrid: function () {
      return grid;
    },

    draw: function () {
      drawHorizontalLines(size);
      drawVerticalLines(size);
    },
  };
};

module.exports = { createGrid };
