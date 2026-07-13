import React from 'react';
import { View, StyleSheet } from 'react-native';
import Piece from './Pice';

export default function ChessBoard() {
  const renderSquare = (i, j) => {
    const isDark = (i + j) % 2 === 1;
    return (
      <View key={`${i}-${j}`} style={[styles.square, { backgroundColor: isDark ? '#444' : '#eee' }]}>
        {/* Ejemplo para mostrar una pieza. Puedes usar lógica real aquí. */}
        {i === 1 && j === 0 && <Piece type="pawn" color="black" />}
      </View>
    );
  };

  const board = [];
  for (let i = 0; i < 8; i++) {
    const row = [];
    for (let j = 0; j < 8; j++) {
      row.push(renderSquare(i, j));
    }
    board.push(<View key={i} style={styles.row}>{row}</View>);
  }

  return <View style={styles.board}>{board}</View>;
}

const styles = StyleSheet.create({
  board: { width: 320, height: 320 },
  row: { flexDirection: 'row' },
  square: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' }
});