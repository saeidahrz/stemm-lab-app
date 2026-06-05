import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { router } from 'expo-router';

export default function ActivitySelectionScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Choose a Challenge</Text>
      <Text style={styles.subtitle}>
        Select a STEMM activity and start collecting real-world results.
      </Text>

      <TouchableOpacity style={styles.featureCard} onPress={() => router.push('/reaction')}>
        <Text style={styles.icon}>⚡</Text>
        <Text style={styles.cardTitle}>Reaction Board</Text>
        <Text style={styles.cardText}>
          Test reaction speed and coordination using a timed challenge.
        </Text>
        <Text style={styles.tag}>Neuroscience • Timing</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.featureCard} onPress={() => router.push('/earthquake')}>
        <Text style={styles.icon}>🏗️</Text>
        <Text style={styles.cardTitle}>Earthquake Structure</Text>
        <Text style={styles.cardText}>
          Measure vibration and stability in an engineering challenge.
        </Text>
        <Text style={styles.tag}>Engineering • Sensors</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.featureCard} onPress={() => router.push('/soundhunter')}>
        <Text style={styles.icon}>🔊</Text>
        <Text style={styles.cardTitle}>Sound Hunter</Text>
        <Text style={styles.cardText}>
          Record sound observations and tag them with GPS location data.
        </Text>
        <Text style={styles.tag}>Environment • GPS</Text>
      </TouchableOpacity>

      <View style={{ height: 30 }} />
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
    fontSize: 15,
    color: '#CBD5E1',
    marginTop: 8,
    marginBottom: 24,
  },
  featureCard: {
    backgroundColor: '#1E293B',
    padding: 20,
    borderRadius: 24,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  icon: {
    fontSize: 34,
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  cardText: {
    color: '#CBD5E1',
    marginTop: 8,
    lineHeight: 20,
  },
  tag: {
    marginTop: 14,
    color: '#14B8A6',
    fontWeight: 'bold',
    fontSize: 13,
  },
});