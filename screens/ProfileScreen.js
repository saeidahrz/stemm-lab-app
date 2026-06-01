import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Team Profile</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Team Name:</Text>
        <Text>STEMM Explorers</Text>

        <Text style={styles.label}>Team Members:</Text>
        <Text>Member 1</Text>
        <Text>Member 2</Text>

        <Text style={styles.label}>Grade Level:</Text>
        <Text>Lower High School</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={() => router.push('/settings')}>
        <Text style={styles.buttonText}>Open Settings</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.signOutButton} onPress={() => router.push('/')}>
          <Text style={styles.buttonText}>Sign Out</Text>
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
  label: { marginTop: 12, fontWeight: 'bold', color: '#1E293B' },
  button: {
    backgroundColor: '#2563EB',
    padding: 14,
    borderRadius: 12,
    marginTop: 20,
  },
  signOutButton: {
    backgroundColor: '#DC2626',
    padding: 14,
    borderRadius: 12,
    marginTop: 12,
  },
  buttonText: { color: 'white', textAlign: 'center', fontWeight: 'bold' },
});