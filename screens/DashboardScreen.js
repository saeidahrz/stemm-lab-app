import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';

export default function DashboardScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>STEMM Lab</Text>
      <Text style={styles.subtitle}>Welcome to your STEMM challenge dashboard.</Text>

      <TouchableOpacity style={styles.card} onPress={() => router.push('/activities')}>
        <Text style={styles.cardTitle}>Start Activity</Text>
        <Text style={styles.cardText}>Choose a STEMM challenge to complete.</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card} onPress={() => router.push('/results')}>
        <Text style={styles.cardTitle}>View Results</Text>
        <Text style={styles.cardText}>Check your previous scores and progress.</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card} onPress={() => router.push('/profile')}>
        <Text style={styles.cardTitle}>Team Profile</Text>
        <Text style={styles.cardText}>View team members and app settings.</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#F5F7FA' },
  title: { fontSize: 32, fontWeight: 'bold', marginTop: 40, color: '#1E293B' },
  subtitle: { fontSize: 16, marginVertical: 16, color: '#475569' },
  card: {
    backgroundColor: 'white',
    padding: 18,
    borderRadius: 14,
    marginVertical: 8,
    elevation: 3,
  },
  cardTitle: { fontSize: 20, fontWeight: 'bold', color: '#2563EB' },
  cardText: { fontSize: 14, color: '#64748B', marginTop: 6 },
});