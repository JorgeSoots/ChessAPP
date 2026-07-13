const isInsideBoard = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;

export const isKingInCheck = (board, color) => {
  let kingPos = null;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const piece = board[r][c];
      if (
        piece &&
        ((color === 'white' && piece === 'K') ||
         (color === 'black' && piece === 'k'))
      ) {
        kingPos = [r, c];
      }
    }
  }
  if (!kingPos) return false;

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const attacker = board[r][c];
      if (
        attacker &&
        (attacker === attacker.toUpperCase()) !== (color === 'white') &&
        isLegalMove([r, c], kingPos, attacker, board, false)
      ) {
        return true;
      }
    }
  }

  return false;
};

export const isLegalMove = (from, to, piece, board, checkJaque = true) => {
  if (!from || !to || !piece || !board) return false;

  const [fr, fc] = from;
  const [tr, tc] = to;

  if (!isInsideBoard(fr, fc) || !isInsideBoard(tr, tc)) return false;

  const target = board?.[tr]?.[tc] ?? null;
  const color = piece === piece.toUpperCase() ? 'white' : 'black';
  const enemy = target ? (target === target.toUpperCase()) !== (piece === piece.toUpperCase()) : false;

  const dr = tr - fr;
  const dc = tc - fc;
  const absR = Math.abs(dr);
  const absC = Math.abs(dc);

  // Peón
  if (piece.toLowerCase() === 'p') {
    const dir = color === 'white' ? -1 : 1;
    const startRow = color === 'white' ? 6 : 1;

    if (dc === 0 && dr === dir && !target) return true;
    if (dc === 0 && fr === startRow && dr === 2 * dir && !target && !board[fr + dir][fc]) return true;
    if (absC === 1 && dr === dir && target && enemy) return true;
    return false;
  }

  // Torre
  if (piece.toLowerCase() === 'r') {
    if (fr === tr || fc === tc) {
      const stepR = dr === 0 ? 0 : dr / absR;
      const stepC = dc === 0 ? 0 : dc / absC;
      let r = fr + stepR;
      let c = fc + stepC;
      while (r !== tr || c !== tc) {
        if (!isInsideBoard(r, c) || board[r][c]) return false;
        r += stepR;
        c += stepC;
      }
      return !target || enemy;
    }
    return false;
  }

  // Alfil
  if (piece.toLowerCase() === 'b') {
    if (!Number.isFinite(dr) || !Number.isFinite(dc)) return false;
    if (absR === absC && absR !== 0) {
      const stepR = dr / absR;
      const stepC = dc / absC;
      let r = fr + stepR;
      let c = fc + stepC;
      while (r !== tr || c !== tc) {
        if (!isInsideBoard(r, c) || board[r][c]) return false;
        r += stepR;
        c += stepC;
      }
      return !target || enemy;
    }
    return false;
  }

  // Caballo
  if (piece.toLowerCase() === 'n') {
    if ((absR === 2 && absC === 1) || (absR === 1 && absC === 2)) {
      return !target || enemy;
    }
    return false;
  }

  // Reina
  if (piece.toLowerCase() === 'q') {
    // Torre
    if (fr === tr || fc === tc) {
      const stepR = dr === 0 ? 0 : dr / absR;
      const stepC = dc === 0 ? 0 : dc / absC;
      let r = fr + stepR;
      let c = fc + stepC;
      while (r !== tr || c !== tc) {
        if (!isInsideBoard(r, c) || board[r][c]) return false;
        r += stepR;
        c += stepC;
      }
      return !target || enemy;
    }

    // Alfil
    if (absR === absC) {
      const stepR = dr / absR;
      const stepC = dc / absC;
      let r = fr + stepR;
      let c = fc + stepC;
      while (r !== tr || c !== tc) {
        if (!isInsideBoard(r, c) || board[r][c]) return false;
        r += stepR;
        c += stepC;
      }
      return !target || enemy;
    }

    return false;
  }

  // Rey
  if (piece.toLowerCase() === 'k') {
    if (absR <= 1 && absC <= 1) return !target || enemy;
    return false;
  }

  return false;
};

export const getLegalMoves = (board, from, turnColor) => {
  const piece = board?.[from[0]]?.[from[1]];
  if (!piece) return [];

  const moves = [];
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const to = [r, c];
      if (
        isLegalMove(from, to, piece, board, true) &&
        !wouldCauseCheck(board, from, to, turnColor)
      ) {
        moves.push(to);
      }
    }
  }
  return moves;
};

export const isCheckmate = (board, color) => {
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const piece = board[r][c];
      if (
        piece &&
        ((color === 'white' && piece === piece.toUpperCase()) ||
         (color === 'black' && piece === piece.toLowerCase()))
      ) {
        const moves = getLegalMoves(board, [r, c], color);
        if (moves.length > 0) return false;
      }
    }
  }
  return isKingInCheck(board, color);
};

const wouldCauseCheck = (board, from, to, color) => {
  if (!from || !to || !board) return false;
  const clone = board.map((row) => [...row]);
  const moving = clone[from[0]][from[1]];
  clone[to[0]][to[1]] = moving;
  clone[from[0]][from[1]] = '';
  return isKingInCheck(clone, color);
};
