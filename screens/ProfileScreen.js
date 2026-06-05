import React from 'react';
import { Text, TouchableOpacity, StyleSheet, View, ScrollView } from 'react-native';
import { router } from 'expo-router';

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>👤 Profile</Text>
      <Text style={styles.subtitle}>Manage your SciQuest team details.</Text>

      <View style={styles.profileCard}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarText}>S</Text>
        </View>

        <Text style={styles.name}>Saeidah</Text>
        <Text style={styles.team}>STEMM Explorers</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Team Details</Text>

        <View style={styles.row}>
          <Text style={styles.label}>Team Name</Text>
          <Text style={styles.value}>STEMM Explorers</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Grade Level</Text>
          <Text style={styles.value}>Lower High School</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Activities Completed</Text>
          <Text style={styles.value}>3</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Average Score</Text>
          <Text style={styles.value}>85</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.button} onPress={() => router.push('/settings')}>
        <Text style={styles.buttonText}>Open Settings</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.logoutButton} onPress={() => router.replace('/login')}>
        <Text style={styles.buttonText}>Sign Out</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#0F172A',
    paddingBottom: 120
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
  },
  profileCard: {
    backgroundColor: '#14B8A6',
    padding: 24,
    borderRadius: 28,
    alignItems: 'center',
    marginBottom: 18,
  },
  avatarCircle: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: '#0F172A',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: 'bold',
  },
  name: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  team: {
    color: '#ECFEFF',
    marginTop: 4,
  },
  card: {
    backgroundColor: '#1E293B',
    padding: 20,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#334155',
  },
  cardTitle: {
    color: '#38BDF8',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  row: {
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
    paddingVertical: 12,
  },
  label: {
    color: '#94A3B8',
    fontSize: 13,
  },
  value: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 3,
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 16,
    borderRadius: 18,
    marginTop: 20,
  },
  logoutButton: {
    backgroundColor: '#DC2626',
    padding: 16,
    borderRadius: 18,
    marginTop: 12,
  },
  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});