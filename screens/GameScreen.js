import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ScrollView
} from 'react-native';
import { ThemeContext } from '../utils/ThemeContext';
import {
  getLegalMoves,
  isKingInCheck,
  isCheckmate
} from '../utils/chessEngine';

const screenWidth = Dimensions.get('window').width;
const boardSize = Math.min(screenWidth - 40, 360);
const squareSize = boardSize / 8;

const initialBoard = [
  ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'],
  ['p', 'p', 'p', 'p', 'p', 'p', 'p', 'p'],
  ['', '', '', '', '', '', '', ''],
  ['', '', '', '', '', '', '', ''],
  ['', '', '', '', '', '', '', ''],
  ['', '', '', '', '', '', '', ''],
  ['P', 'P', 'P', 'P', 'P', 'P', 'P', 'P'],
  ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R']
];

const AI_COLOR = 'black';

export default function GameScreen() {
  const { theme } = useContext(ThemeContext);
  const [board, setBoard] = useState(initialBoard);
  const [turn, setTurn] = useState('white');
  const [selected, setSelected] = useState(null);
  const [legalMoves, setLegalMoves] = useState([]);
  const [lastAIMove, setLastAIMove] = useState(null);
  const [difficulty, setDifficulty] = useState('medium');
  const [style, setStyle] = useState('aggressive');
  const [suggestedMove, setSuggestedMove] = useState(null);
  const [capturedWhite, setCapturedWhite] = useState([]);
  const [capturedBlack, setCapturedBlack] = useState([]);
  const [achievements, setAchievements] = useState({
    easy: { aggressive: false, balanced: false, defensive: false },
    medium: { aggressive: false, balanced: false, defensive: false },
    hard: { aggressive: false, balanced: false, defensive: false }
  });
    const renderDifficultySelector = () => {
    const options = ['easy', 'medium', 'hard'];
    return (
      <View style={styles.difficultyContainer}>
        {options.map((level) => (
          <TouchableOpacity
            key={level}
            onPress={() => setDifficulty(level)}
            style={[
              styles.difficultyButton,
              difficulty === level && styles.difficultySelected
            ]}
          >
            <Text style={styles.difficultyText}>
              {level.charAt(0).toUpperCase() + level.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  const renderStyleSelector = () => {
    const options = ['aggressive', 'balanced', 'defensive'];
    return (
      <View style={styles.styleContainer}>
        {options.map((type) => (
          <TouchableOpacity
            key={type}
            onPress={() => setStyle(type)}
            style={[
              styles.styleButton,
              style === type && styles.styleSelected
            ]}
          >
            <Text style={styles.styleText}>
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  const cloneBoard = (boardState) => boardState.map((row) => [...row]);

  const countPieces = (boardState) =>
    boardState.flat().filter((cell) => cell !== '').length;

  const dynamicDepth = () => {
    if (difficulty === 'easy') return 1;
    if (difficulty === 'medium') return 2;
    return 2;
  };

  const getSuggestion = () => {
    const depth = dynamicDepth();
    const move = getBestMove(board, 'white', depth, -Infinity, Infinity);
    setSuggestedMove(move);
  };

  const unlockAchievement = () => {
    setAchievements((prev) => {
      const alreadyUnlocked = prev[difficulty][style];
      if (!alreadyUnlocked) {
        alert(`¡Logro desbloqueado! Ganaste en modo ${difficulty} (${style})`);
      }
      return {
        ...prev,
        [difficulty]: {
          ...prev[difficulty],
          [style]: true
        }
      };
    });
  };
    useEffect(() => {
    if (turn === AI_COLOR) {
      const depth = dynamicDepth();
      requestAnimationFrame(() => {
        const bestMove = getBestMove(board, AI_COLOR, depth, -Infinity, Infinity);
        if (bestMove) {
          movePiece(bestMove.from[0], bestMove.from[1], bestMove.to[0], bestMove.to[1]);
        }
      });
    }
  }, [turn, difficulty, style]);

  const wouldCauseCheck = (boardState, from, to, color) => {
    const clone = cloneBoard(boardState);
    const piece = clone[from[0]][from[1]];
    clone[to[0]][to[1]] = piece;
    clone[from[0]][from[1]] = '';
    return isKingInCheck(clone, color);
  };

  const promoteIfNeeded = (piece, toRow) => {
    if (piece.toLowerCase() === 'p') {
      if (piece === 'P' && toRow === 0) return 'Q';
      if (piece === 'p' && toRow === 7) return 'q';
    }
    return piece;
  };

  const movePiece = (fromRow, fromCol, toRow, toCol) => {
    let piece = board[fromRow][fromCol];
    const newBoard = cloneBoard(board);
    const target = board[toRow][toCol];

    if (target) {
      if (target === target.toUpperCase()) {
        setCapturedWhite((prev) => [...prev, target]);
      } else {
        setCapturedBlack((prev) => [...prev, target]);
      }
    }

    piece = promoteIfNeeded(piece, toRow);
    newBoard[toRow][toCol] = piece;
    newBoard[fromRow][fromCol] = '';
    const nextTurn = turn === 'white' ? 'black' : 'white';

    setBoard(newBoard);
    setSelected(null);
    setLegalMoves([]);
    setTurn(nextTurn);
    setSuggestedMove(null);

    if (isKingInCheck(newBoard, nextTurn)) {
      if (isCheckmate(newBoard, nextTurn)) {
        alert(`¡Jaque mate! Gana ${turn}`);
        if (turn === 'white') unlockAchievement();
      } else {
        alert(`${nextTurn} está en jaque`);
      }
    }
  };

  const pieceScores = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };

  const evaluateBoard = (boardState) => {
    let score = 0;

    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const piece = boardState[r][c];
        if (!piece) continue;

        const value = pieceScores[piece.toLowerCase()] || 0;
        const isWhite = piece === piece.toUpperCase();
        const multiplier = isWhite ? 1 : -1;

        score += value * multiplier;

        const moves = getLegalMoves(boardState, [r, c], isWhite ? 'white' : 'black');

        if (style === 'aggressive') {
          for (const [tr, tc] of moves) {
            const target = boardState[tr][tc];
            if (target && (target === target.toUpperCase()) !== isWhite) {
              score += 0.5 * multiplier;
            }
          }
        }

        if (style === 'defensive') {
          for (const [tr, tc] of moves) {
            const target = boardState[tr][tc];
            if (target && (target === target.toUpperCase()) === isWhite) {
              score += 0.3 * multiplier;
            }
          }
        }
      }
    }

    return score;
  };
    const getBestMove = (boardState, color, depth, alpha, beta) => {
  let best = null;
  let bestScore = color === 'black' ? Infinity : -Infinity;

  const prioritize = (moves, boardState, color) => {
    return moves.sort((a, b) => {
      const targetA = boardState[a[0]][a[1]];
      const targetB = boardState[b[0]][b[1]];
      const scoreA = pieceScores[targetA?.toLowerCase()] || 0;
      const scoreB = pieceScores[targetB?.toLowerCase()] || 0;
      return scoreB - scoreA; // primero capturas más valiosas
    });
  };

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const piece = boardState[r][c];
      if (
        !piece ||
        (color === 'white' && piece !== piece.toUpperCase()) ||
        (color === 'black' && piece !== piece.toLowerCase())
      ) continue;

      let moves = getLegalMoves(boardState, [r, c], color);
      if (depth > 1) {
        moves = prioritize(moves, boardState, color); // ordena si la profundidad lo amerita
        moves = moves.slice(0, 6); // limita a 6 mejores para acelerar
      }

      for (const to of moves) {
        const clone = cloneBoard(boardState);
        let movingPiece = clone[r][c];
        movingPiece = promoteIfNeeded(movingPiece, to[0]);
        clone[to[0]][to[1]] = movingPiece;
        clone[r][c] = '';

        if (wouldCauseCheck(boardState, [r, c], to, color)) continue;

        const score = minimax(
          clone,
          depth - 1,
          color === 'white' ? 'black' : 'white',
          alpha,
          beta
        );

        if (
          (color === 'white' && score > bestScore) ||
          (color === 'black' && score < bestScore)
        ) {
          bestScore = score;
          best = { from: [r, c], to };
        }

        if (color === 'white') {
          alpha = Math.max(alpha, bestScore);
          if (beta <= alpha) break;
        } else {
          beta = Math.min(beta, bestScore);
          if (beta <= alpha) break;
        }
      }
    }
  }

  return best;
};

  const minimax = (boardState, depth, currentColor, alpha, beta) => {
    if (depth === 0) return evaluateBoard(boardState);

    let bestScore = currentColor === 'white' ? -Infinity : Infinity;

    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const piece = boardState[r][c];
        if (
          !piece ||
          (currentColor === 'white' && piece !== piece.toUpperCase()) ||
          (currentColor === 'black' && piece !== piece.toLowerCase())
        ) continue;

        const moves = getLegalMoves(boardState, [r, c], currentColor);
        for (const to of moves) {
          const clone = cloneBoard(boardState);
          let movingPiece = clone[r][c];
          movingPiece = promoteIfNeeded(movingPiece, to[0]);
          clone[to[0]][to[1]] = movingPiece;
          clone[r][c] = '';

          if (wouldCauseCheck(boardState, [r, c], to, currentColor)) continue;

          const score = minimax(clone, depth - 1, currentColor === 'white' ? 'black' : 'white', alpha, beta);

          if (currentColor === 'white') {
            bestScore = Math.max(bestScore, score);
            alpha = Math.max(alpha, bestScore);
            if (beta <= alpha) break;
          } else {
            bestScore = Math.min(bestScore, score);
            beta = Math.min(beta, bestScore);
            if (beta <= alpha) break;
          }
        }
      }
    }
    return bestScore;
  };
    const handlePress = (row, col) => {
    const cell = board[row][col];
    const color = cell === cell.toUpperCase() ? 'white' : 'black';

    if (selected) {
      const [fromRow, fromCol] = selected;
      const piece = board[fromRow][fromCol];
      const isLegal = legalMoves.some(([r, c]) => r === row && c === col);

      if (isLegal) {
        movePiece(fromRow, fromCol, row, col);
      } else {
        setSelected(null);
        setLegalMoves([]);
      }
    } else {
      if (cell && color === turn) {
        setSelected([row, col]);
        const moves = getLegalMoves(board, [row, col], turn);
        setLegalMoves(moves);
      }
    }
  };

  const renderPiece = (symbol) => {
    if (!symbol) return null;
    return <Text style={styles.piece}>{symbol}</Text>;
  };

  return (
    <ScrollView
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={styles.container}
    >
      <Text style={[styles.title, { color: theme.text }]}>Turno: {turn}</Text>
      {renderDifficultySelector()}
      {renderStyleSelector()}
      <View style={[styles.board, { width: boardSize, height: boardSize }]}>
        {board.map((rowArr, rowIdx) => (
          <View key={rowIdx} style={styles.row}>
            {rowArr.map((cell, colIdx) => {
              const isDark = (rowIdx + colIdx) % 2 === 1;
              const bgColor = isDark
                ? theme.squareDark ?? '#769656'
                : theme.squareLight ?? '#eeeed2';

              const isSelected =
                selected?.[0] === rowIdx && selected?.[1] === colIdx;
              const isLegal = legalMoves.some(
                ([r, c]) => r === rowIdx && c === colIdx
              );
              const isSuggested =
                suggestedMove &&
                ((suggestedMove.from[0] === rowIdx && suggestedMove.from[1] === colIdx) ||
                 (suggestedMove.to[0] === rowIdx && suggestedMove.to[1] === colIdx));

              const squareStyle = {
                backgroundColor: bgColor,
                borderWidth: isSelected ? 2 : isLegal ? 1 : isSuggested ? 2 : 0,
                borderColor: isSelected
                  ? '#ffa500'
                  : isLegal
                  ? '#999'
                  : isSuggested
                  ? '#ffff00'
                  : 'transparent'
              };

              return (
                <TouchableOpacity
                  key={colIdx}
                  onPress={() => handlePress(rowIdx, colIdx)}
                  style={[
                    styles.square,
                    squareStyle,
                    { width: squareSize, height: squareSize }
                  ]}
                >
                  {renderPiece(cell)}
                </TouchableOpacity>
              );
            })}
          </View>
        ))}
      </View>

      <View style={styles.capturedContainer}>
        <Text style={[styles.capturedTitle, { color: theme.text }]}>Piezas capturadas:</Text>
        <View style={styles.capturedRow}>
          <Text style={[styles.capturedLabel, { color: theme.text }]}>Blancas:</Text>
          <Text style={styles.capturedPieces}>{capturedWhite.join(' ')}</Text>
        </View>
        <View style={styles.capturedRow}>
          <Text style={[styles.capturedLabel, { color: theme.text }]}>Negras:</Text>
          <Text style={styles.capturedPieces}>{capturedBlack.join(' ')}</Text>
        </View>
      </View>

      {difficulty !== 'hard' && (
        <TouchableOpacity
          style={[styles.suggestionButton, { backgroundColor: theme.squareDark ?? '#444' }]}
          onPress={getSuggestion}
        >
          <Text style={[styles.suggestionButtonText, { color: theme.text }]}>
            Obtener sugerencia
          </Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: { padding: 20, alignItems: 'center' },
  title: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 10
  },
  difficultyContainer: {
    flexDirection: 'row',
    marginBottom: 10,
    gap: 10
  },
  difficultyButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: '#555',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
    marginHorizontal: 4
  },
  difficultySelected: {
    backgroundColor: '#ffa500'
  },
  difficultyText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#fff'
  },
  styleContainer: {
    flexDirection: 'row',
    marginBottom: 10,
    gap: 10
  },
  styleButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: '#555',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
    marginHorizontal: 4
  },
  styleSelected: {
    backgroundColor: '#4caf50'
  },
  styleText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#fff'
  },
  board: {
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#444',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    marginBottom: 20
  },
  row: { flexDirection: 'row' },
  square: {
    justifyContent: 'center',
    alignItems: 'center'
  },
  piece: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111'
  },
  capturedContainer: {
    marginBottom: 20,
    width: '100%',
    alignItems: 'center'
  },
  capturedTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6
  },
  capturedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4
  },
  capturedLabel: {
    fontSize: 14,
    fontWeight: '500',
    marginRight: 8
  },
  capturedPieces: {
    fontSize: 16,
    color: '#ddd'
  },
  suggestionButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 14,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 4
  },
  suggestionButtonText: {
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center'
  }
});