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
  const pallete = [
    { r: 0, g: 217, b: 255, a: 255 },
    { r: 65, g: 105, b: 225, a: 255 },
    { r: 255, g: 159, b: 28, a: 255 },
    { r: 255, g: 214, b: 10, a: 255 },
    { r: 57, g: 211, b: 83, a: 255 },
    { r: 185, g: 103, b: 255, a: 255 },
    { r: 255, g: 69, b: 103, a: 255 },
  ];

  const shape = getRandomShape();
  const color = pallete[Math.floor(Math.random() * pallete.length)];
  return { row, col, shape, color };
};

const isMovementPossible = (shape, board, row, col) => {
  for (let i = 0; i < shape.length; i++) {
    for (let j = 0; j < shape[0].length; j++) {
      if (shape[i][j] === 1) {
        if (board[row + i][col + j].state) return false;
      }
    }
  }

  return true;
};

const shouldMoveDown = (block, board) => {
  return (
    board.length > block.shape.length + block.row &&
    isMovementPossible(block.shape, board, block.row + 1, block.col)
  );
};

const shouldMoveLeft = (block, board) => {
  const { shape, row, col } = block;

  if (col - 1 < 0) return false;
  if (!r.IsKeyPressed(r.KEY_LEFT)) return false;
  if (!isMovementPossible(shape, board, row, col - 1)) return false;

  return true;
};

const shouldMoveRight = (block, board) => {
  const { shape, row, col } = block;

  if (col + shape[0].length + 1 > board[0].length) return false;
  if (!r.IsKeyPressed(r.KEY_RIGHT)) return false;
  if (!isMovementPossible(shape, board, row, col + 1)) return false;

  return true;
};

const rotateBoard = (board) => {
  const newboard = [];
  for (let i = 0; i < board[0].length; i++) {
    const arr = [];
    for (let j = 0; j < board.length; j++) {
      arr.push(board[board.length - j - 1][i]);
    }
    newboard.push(arr);
  }

  return newboard;
};

const calcRightBounds = (block, board) => {
  for (let j = block.col; j < board[0].length; j++) {
    if (board[block.row][j].state) return j;
  }

  return board[0].length;
};

const calcLeftBound = (row, col, rotatedShape, board) => {
  for (let j = col + rotatedShape[0].length - 1; j >= 0; j--) {
    if (board[row + rotatedShape.length - 1][j].state) return j;
  }

  return 0;
};

const calcBottomBound = (block, rotatedShape, board) => {
  const upToRight = Math.min(
    block.col + rotatedShape[0].length,
    board[0].length,
  );

  for (let i = block.row; i < board.length; i++) {
    for (let j = block.col; j < upToRight; j++) {
      if (board[i][j].state) {
        return i;
      }
    }
  }

  return board.length;
};

const rotateBlock = (block, board) => {
  const rotatedShape = rotateBoard(block.shape);

  const rightBound = calcRightBounds(block, board);
  const colOffset =
    Math.min(rightBound, block.col + rotatedShape[0].length) -
    (block.col + rotatedShape[0].length);

  const bottomBound = calcBottomBound(block, rotatedShape, board);
  const rowOffset =
    Math.min(bottomBound, block.row + rotatedShape.length) -
    (block.row + rotatedShape.length);

  const newCol = block.col + colOffset;
  const newRow = block.row + rowOffset;

  const colLeftBound = calcLeftBound(newRow, newCol, rotatedShape, board);
  if (newCol < colLeftBound) return block;

  return {
    ...block,
    row: newRow,
    col: newCol,
    shape: rotatedShape,
  };
};

const updateBlock = (cf, speed, block, board) => {
  if (r.IsKeyPressed(r.KEY_UP)) block = rotateBlock(block, board);

  if (r.IsKeyPressed(r.KEY_SPACE)) {
    while (shouldMoveDown(block, board)) {
      block.row += 1;
    }
  }

  if (shouldMoveLeft(block, board)) block.col -= 1;
  if (shouldMoveRight(block, board)) block.col += 1;

  if (
    (cf % speed === 0 || r.IsKeyPressed(r.KEY_DOWN)) &&
    shouldMoveDown(block, board)
  )
    block.row += 1;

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

        r.DrawRectangleRec(rec, block.color);
      }
    }
  }
};

module.exports = { getRandomBlock, updateBlock, drawBlock, shouldMoveDown };
