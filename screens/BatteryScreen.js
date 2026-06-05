import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import * as Battery from 'expo-battery';

export default function BatteryScreen() {
  const [batteryLevel, setBatteryLevel] = useState(null);

  useEffect(() => {
    const getBatteryInfo = async () => {
      const level = await Battery.getBatteryLevelAsync();
      setBatteryLevel(Math.round(level * 100));
    };

    getBatteryInfo();
  }, []);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>🔋 Battery Monitor</Text>
      <Text style={styles.subtitle}>
        SciQuest checks device battery before students begin STEMM activities.
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Current Battery Status</Text>

        <Text style={styles.batteryNumber}>
          🔋 {batteryLevel !== null ? `${batteryLevel}%` : 'Loading...'}
        </Text>

        {batteryLevel !== null && batteryLevel >= 50 && (
          <Text style={styles.good}>Battery Status: Good</Text>
        )}

        {batteryLevel !== null && batteryLevel < 50 && batteryLevel >= 20 && (
          <Text style={styles.medium}>Battery Status: Moderate</Text>
        )}

        {batteryLevel !== null && batteryLevel < 20 && (
          <>
            <Text style={styles.warning}>⚠️ Low Battery Detected</Text>

            <View style={styles.notificationCard}>
              <Text style={styles.notificationTitle}>SciQuest Reminder</Text>
              <Text style={styles.notificationText}>
                Your battery is running low. Charge your device before starting a STEMM challenge.
              </Text>
            </View>
          </>
        )}

        <Text style={styles.description}>
          Battery monitoring helps prevent students from starting activities when their device may shut down.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Why this matters</Text>
        <Text style={styles.description}>
          Activities such as GPS recording, sensor testing, and result uploads can use extra battery. SciQuest checks battery status so users can prepare before starting.
        </Text>
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#0F172A',
  },
  title: {
    fontSize: 34,
    fontWeight: 'bold',
    marginTop: 42,
    color: '#FFFFFF',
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
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#38BDF8',
    marginBottom: 12,
  },
  batteryNumber: {
    fontSize: 46,
    fontWeight: 'bold',
    color: '#14B8A6',
    marginBottom: 12,
  },
  good: {
    color: '#22C55E',
    fontWeight: 'bold',
    marginBottom: 12,
  },
  medium: {
    color: '#F59E0B',
    fontWeight: 'bold',
    marginBottom: 12,
  },
  warning: {
    color: '#EF4444',
    fontWeight: 'bold',
    marginBottom: 12,
  },
  notificationCard: {
    backgroundColor: '#FEF3C7',
    padding: 14,
    borderRadius: 14,
    marginBottom: 12,
  },
  notificationTitle: {
    fontWeight: 'bold',
    color: '#92400E',
    marginBottom: 4,
  },
  notificationText: {
    color: '#92400E',
  },
  description: {
    color: '#CBD5E1',
    lineHeight: 20,
  },
});