import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function SettingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>

      <View style={styles.card}>
        <Text style={styles.setting}>Notifications: Enabled</Text>
        <Text style={styles.setting}>Offline Mode: Available</Text>
        <Text style={styles.setting}>Battery Warning: Enabled</Text>
        <Text style={styles.setting}>Theme: Light Mode</Text>
      </View>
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
    elevation: 3,
  },
  setting: { fontSize: 16, marginVertical: 8, color: '#1E293B' },
});