import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';

export default function ActivitySelectionScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose an Activity</Text>

      <TouchableOpacity style={styles.card} onPress={() => router.push('/results')}>
        <Text style={styles.cardTitle}>Reaction Board Challenge</Text>
        <Text style={styles.cardText}>Test reaction time and coordination.</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card} onPress={() => router.push('/results')}>
        <Text style={styles.cardTitle}>Earthquake Structure Challenge</Text>
        <Text style={styles.cardText}>Use motion sensors to test vibration stability.</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card} onPress={() => router.push('/results')}>
        <Text style={styles.cardTitle}>Sound Pollution Hunter</Text>
        <Text style={styles.cardText}>Use sound and location data to compare noise levels.</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#F5F7FA' },
  title: { fontSize: 28, fontWeight: 'bold', marginTop: 40, marginBottom: 20, color: '#1E293B' },
  card: {
    backgroundColor: 'white',
    padding: 18,
    borderRadius: 14,
    marginVertical: 8,
    elevation: 3,
  },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#2563EB' },
  cardText: { fontSize: 14, color: '#64748B', marginTop: 6 },
});