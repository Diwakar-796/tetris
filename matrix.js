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

const isRowFull = (matrix) => {
  let i = 0;
  while (i < matrix.length) {
    if (matrix[i].every((n) => n)) {
      matrix.splice(i, 1);
      matrix.unshift(getEmptyArray(matrix[0].length));
      i--;
    }

    i++;
  }

  return matrix;
};

const updateMatrix = (block, matrix) => {
  const { shape, row, col } = block;

  for (let i = 0; i < shape.length; i++) {
    for (let j = 0; j < shape[0].length; j++) {
      if (shape[i][j] === 1) {
        matrix[row + i][col + j] = true;
      }
    }
  }

  matrix = isRowFull(matrix);

  return matrix;
};

const drawMatrix = (matrix, size) => {
  for (let col = 0; col < matrix.length; col++) {
    for (let row = 0; row < matrix[0].length; row++) {
      if (matrix[col][row]) {
        const rec = {
          x: row * size,
          y: col * size,
          width: size,
          height: size,
        };

        r.DrawRectangleRec(rec, r.RED);
      }
    }
  }
};

module.exports = {
  getEmptyArray,
  getEmptyMatrix,
  updateMatrix,
  drawMatrix,
};
