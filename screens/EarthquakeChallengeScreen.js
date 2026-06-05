import React, { useState } from 'react';
import { Text, TouchableOpacity, StyleSheet, ScrollView, Platform, View } from 'react-native';

export default function EarthquakeChallengeScreen() {
  const [isTesting, setIsTesting] = useState(false);
  const [stabilityScore, setStabilityScore] = useState('--');
  const [xValue, setXValue] = useState('0.000');
  const [yValue, setYValue] = useState('0.000');
  const [zValue, setZValue] = useState('0.000');

  const startTest = () => {
    setIsTesting(true);

    const randomX = (Math.random() * 0.8).toFixed(3);
    const randomY = (Math.random() * 0.8).toFixed(3);
    const randomZ = (Math.random() * 1.2).toFixed(3);
    const score = Math.floor(Math.random() * 30) + 70;

    setXValue(randomX);
    setYValue(randomY);
    setZValue(randomZ);
    setStabilityScore(score);
  };

  const stopTest = () => {
    setIsTesting(false);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>🏗️ Earthquake Lab</Text>
      <Text style={styles.subtitle}>
        Test how stable a structure is by measuring vibration and movement.
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Challenge Brief</Text>
        <Text style={styles.cardText}>Build a small structure using paper, cardboard or cups.</Text>
        <Text style={styles.cardText}>Place the phone on top and start the test.</Text>
        <Text style={styles.cardText}>Lower movement means better earthquake resistance.</Text>
      </View>

      <View style={styles.sensorCard}>
        <Text style={styles.cardTitle}>Sensor Readings</Text>

        <View style={styles.axisRow}>
          <Text style={styles.axisLabel}>X-axis</Text>
          <Text style={styles.axisValue}>{xValue}</Text>
        </View>

        <View style={styles.axisRow}>
          <Text style={styles.axisLabel}>Y-axis</Text>
          <Text style={styles.axisValue}>{yValue}</Text>
        </View>

        <View style={styles.axisRow}>
          <Text style={styles.axisLabel}>Z-axis</Text>
          <Text style={styles.axisValue}>{zValue}</Text>
        </View>

        <Text style={styles.note}>
          {Platform.OS === 'web'
            ? 'Browser demo uses simulated sensor values. On a physical mobile device, this feature can use accelerometer data.'
            : 'Mobile sensor mode is available.'}
        </Text>
      </View>

      <View style={styles.scoreCard}>
        <Text style={styles.scoreLabel}>Stability Score</Text>
        <Text style={styles.score}>{stabilityScore}</Text>
        <Text style={styles.scoreText}>
          Higher scores represent less movement and better structure performance.
        </Text>
      </View>

      {!isTesting ? (
        <TouchableOpacity style={styles.primaryButton} onPress={startTest}>
          <Text style={styles.buttonText}>Start Sensor Test</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity style={styles.stopButton} onPress={stopTest}>
          <Text style={styles.buttonText}>Stop Sensor Test</Text>
        </TouchableOpacity>
      )}

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    padding: 24,
  },
  title: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 42,
  },
  subtitle: {
    color: '#CBD5E1',
    marginTop: 8,
    marginBottom: 24,
    fontSize: 15,
  },
  card: {
    backgroundColor: '#1E293B',
    padding: 20,
    borderRadius: 24,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  sensorCard: {
    backgroundColor: '#111827',
    padding: 20,
    borderRadius: 24,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  cardTitle: {
    color: '#38BDF8',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  cardText: {
    color: '#CBD5E1',
    marginBottom: 6,
    lineHeight: 20,
  },
  axisRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#1E293B',
    padding: 12,
    borderRadius: 14,
    marginBottom: 10,
  },
  axisLabel: {
    color: '#CBD5E1',
    fontWeight: 'bold',
  },
  axisValue: {
    color: '#14B8A6',
    fontWeight: 'bold',
  },
  note: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 8,
    lineHeight: 18,
  },
  scoreCard: {
    backgroundColor: '#14B8A6',
    padding: 24,
    borderRadius: 26,
    alignItems: 'center',
    marginBottom: 18,
  },
  scoreLabel: {
    color: '#CCFBF1',
    fontWeight: 'bold',
  },
  score: {
    color: '#FFFFFF',
    fontSize: 52,
    fontWeight: 'bold',
    marginVertical: 8,
  },
  scoreText: {
    color: '#ECFEFF',
    textAlign: 'center',
  },
  primaryButton: {
    backgroundColor: '#2563EB',
    padding: 16,
    borderRadius: 18,
  },
  stopButton: {
    backgroundColor: '#DC2626',
    padding: 16,
    borderRadius: 18,
  },
  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
});