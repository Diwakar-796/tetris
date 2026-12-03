const r = require("raylib");

const isMovementPossible = (shape, matrix, row, col) => {
  for (let i = 0; i < shape.length; i++) {
    for (let j = 0; j < shape[0].length; j++) {
      if (shape[i][j] === 1) {
        if (matrix[row + i][col + j]) return false;
      }
    }
  }

  return true;
};

const shouldMoveDown = (block, matrix) => {
  return (
    matrix.length > block.shape.length + block.row &&
    isMovementPossible(block.shape, matrix, block.row + 1, block.col)
  );
};

const shouldMoveLeft = (block, matrix) => {
  const { shape, row, col } = block;

  if (col - 1 < 0) return false;
  if (!r.IsKeyPressed(r.KEY_LEFT)) return false;
  if (!isMovementPossible(shape, matrix, row, col - 1)) return false;

  return true;
};

const shouldMoveRight = (block, matrix) => {
  const { shape, row, col } = block;

  if (col + shape[0].length + 1 > matrix[0].length) return false;
  if (!r.IsKeyPressed(r.KEY_RIGHT)) return false;
  if (!isMovementPossible(shape, matrix, row, col + 1)) return false;

  return true;
};

const rotateMatrix = (matrix) => {
  const newMatrix = [];
  for (let i = 0; i < matrix[0].length; i++) {
    const arr = [];
    for (let j = 0; j < matrix.length; j++) {
      arr.push(matrix[matrix.length - j - 1][i]);
    }
    newMatrix.push(arr);
  }

  return newMatrix;
};

const updateBlock = (cf, speed, block, matrix) => {
  if (r.IsKeyPressed(r.KEY_UP)) {
    const newShape = rotateMatrix(block.shape);
    const min = Math.min(matrix[0].length, block.col + newShape[0].length);
    const offset = min - (block.col + newShape[0].length);

    return {
      ...block,
      col: block.col + offset,
      shape: newShape,
    };
  }

  if (cf % speed === 0 && shouldMoveDown(block, matrix)) {
    block.row += 1;
  }

  if (shouldMoveLeft(block, matrix)) block.col -= 1;
  if (shouldMoveRight(block, matrix)) block.col += 1;

  return block;
};

const drawBlock = (block, size) => {
  const { shape, row, col } = block;

  for (let i = 0; i < shape.length; i++) {
    for (let j = 0; j < shape[0].length; j++) {
      if (shape[i][j] === 1) {
        const x = (j + col) * size;
        const y = (i + row) * size;
        r.DrawRectangle(x, y, size, size, r.BLUE);
      }
    }
  }
};

module.exports = { updateBlock, drawBlock, shouldMoveDown };
