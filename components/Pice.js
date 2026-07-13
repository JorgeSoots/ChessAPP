import React from 'react';
import { Image, StyleSheet } from 'react-native';

export default function Piece({ type, color }) {
  // Reemplaza estas imágenes por tus propios íconos en assets/pieces/
  const pieces = {
    pawn: require('../assets/pieces/pawn.png'),
    king: require('../assets/pieces/king.png'),
    queen: require('../assets/pieces/queen.png'),
    // Agrega más piezas aquí
  };

  return <Image source={pieces[type]} style={[styles.piece, color === 'white' ? styles.white : styles.black]} />;
}

const styles = StyleSheet.create({
  piece: { width: 36, height: 36 },
  white: { tintColor: '#eaeaea' },
  black: { tintColor: '#333' }
});