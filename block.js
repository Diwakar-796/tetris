const r = require("raylib");

const getRandomShape = () => {
  const shapes = [
    [[1], [1]],
    [[1], [1], [1], [1]],
    [
      [1, 1],
      [1, 1],
    ],
    [
      [1, 1, 1],
      [0, 1, 0],
    ],
    [
      [1, 1, 0],
      [0, 1, 1],
    ],
    [
      [1, 1, 1],
      [0, 0, 1],
    ],
  ];

  const idx = Math.floor(Math.random() * shapes.length);
  return shapes[idx];
};

const getRandomBlock = (row, col) => {
  const shape = getRandomShape();
  return { row, col, shape };
};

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
    const rotatedShape = rotateMatrix(block.shape);

    const rowOffset =
      Math.min(matrix.length, block.row + rotatedShape.length) -
      (block.row + rotatedShape.length);

    const colOffset =
      Math.min(matrix[0].length, block.col + rotatedShape[0].length) -
      (block.col + rotatedShape[0].length);

    const newRow = block.row + rowOffset;
    const newCol = block.col + colOffset;

    for (let i = newRow; i < rotatedShape.length + newRow; i++) {
      for (let j = newCol; j < rotatedShape[0].length + newCol; j++) {
        if (matrix[i][j]) {
          const rOffset =
            Math.min(i, newRow + rotatedShape.length) -
            (newRow + rotatedShape.length);

          const cOffset =
            Math.min(j, newCol + rotatedShape[0].length) -
            (newCol + rotatedShape[0].length);

          const tempRow = newRow + rOffset;
          const tempCol = newCol + cOffset;

          if (tempCol < 0) return block;
          if (tempRow < 0) return block;

          for (let k = tempRow; k < rotatedShape.length + tempRow; k++) {
            for (let l = tempCol; l < rotatedShape[0].length + tempCol; l++) {
              if (matrix[k][l]) return block;
            }
          }

          return {
            row: newRow + rOffset,
            col: newCol + cOffset,
            shape: rotatedShape,
          };
        }
      }
    }

    return {
      col: newCol,
      row: newRow,
      shape: rotatedShape,
    };
  }

  if (
    (cf % speed === 0 || r.IsKeyPressed(r.KEY_DOWN)) &&
    shouldMoveDown(block, matrix)
  ) {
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
        const rec = {
          x: (j + col) * size,
          y: (i + row) * size,
          width: size,
          height: size,
        };

        r.DrawRectangleRec(rec, r.BLUE);
      }
    }
  }
};

module.exports = { getRandomBlock, updateBlock, drawBlock, shouldMoveDown };
