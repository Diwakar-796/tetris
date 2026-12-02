const r = require("raylib");

const getEmptyMatrix = (rows, cols) => {
  const matrix = [];
  for (let i = 0; i < rows; i++) {
    matrix[i] = getEmptyArray(cols);
  }

  return matrix;
};

const getEmptyArray = (range) => {
  const arr = [];
  for (let i = 0; i < range; i++) {
    arr.push(false);
  }

  return arr;
};

const drawMatrix = (matrix, size) => {
  for (let col = 0; col < matrix.length; col++) {
    for (let row = 0; row < matrix[0].length; row++) {
      if (matrix[col][row]) {
        const x = row * size;
        const y = col * size;
        r.DrawRectangle(x, y, size, size, r.RED);
      }
    }
  }
};

module.exports = {
  getEmptyArray,
  getEmptyMatrix,
  drawMatrix,
};
