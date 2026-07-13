import React, { useContext, useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, ActivityIndicator } from 'react-native';
import { ThemeContext } from '../utils/ThemeContext';
import { getAuth } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../services/firebase'; // tu instancia de Firestore

export default function ProfileScreen() {
  const { theme } = useContext(ThemeContext);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      const auth = getAuth();
      const currentUser = auth.currentUser;
      if (!currentUser) return;

      const ref = doc(db, 'users', currentUser.uid);
      const snapshot = await getDoc(ref);
      if (snapshot.exists()) {
        setUserData(snapshot.data());
      }
      setLoading(false);
    };

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <ActivityIndicator size="large" color={theme.text} />
        <Text style={{ color: theme.text, marginTop: 10 }}>Cargando perfil...</Text>
      </View>
    );
  }

  if (!userData) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <Text style={{ color: theme.text }}>No se encontró el perfil del usuario.</Text>
      </View>
    );
  }

  const { name, elo, gamesPlayed, gamesWon, gamesLost, achievements, avatar } = userData;

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Image
        source={require('../assets/avatar.png')} // puedes usar avatar dinámico si lo implementas
        style={styles.avatar}
      />
      <Text style={[styles.name, { color: theme.text }]}>
        {name || 'Tu Usuario'}
      </Text>
      <Text style={[styles.stats, { color: theme.text }]}>Ranking: {elo}</Text>
      <Text style={[styles.stats, { color: theme.text }]}>Partidas jugadas: {gamesPlayed}</Text>
      <Text style={[styles.stats, { color: theme.text }]}>Ganadas: {gamesWon}</Text>
      <Text style={[styles.stats, { color: theme.text }]}>Perdidas: {gamesLost}</Text>
      <Text style={[styles.stats, { color: theme.text }]}>
        Logros: {achievements?.length || 0} desbloqueados
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 15 },
  name: { fontSize: 24, fontWeight: 'bold' },
  stats: { fontSize: 16, marginTop: 5 }
});