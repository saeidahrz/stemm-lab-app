import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { router } from 'expo-router';
import * as Battery from 'expo-battery';
import { auth } from '../services/firebaseConfig';


export default function DashboardScreen() {
  const studentName = auth.currentUser?.displayName || 'Student';
  const [batteryLevel, setBatteryLevel] = useState(null);

  useEffect(() => {
    const getBatteryLevel = async () => {
      const level = await Battery.getBatteryLevelAsync();
      setBatteryLevel(Math.round(level * 100));
    };

    getBatteryLevel();
  }, []);

  return (
    <View style={styles.screen}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.appName}>SciQuest</Text>
            <Text style={styles.welcome}>Welcome back 👋</Text>
          </View>

          <View style={styles.headerIcons}>
            <TouchableOpacity style={styles.smallIcon} onPress={() => router.push('/battery')}>
              <Text style={styles.batteryText}>
                🔋 {batteryLevel !== null ? `${batteryLevel}%` : '--'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.smallIcon} onPress={() => router.push('/notifications')}>
              <Text style={styles.iconText}>🔔</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity style={styles.heroCard} onPress={() => router.push('/activities')}>
          <Text style={styles.heroLabel}>Continue Learning</Text>
          <Text style={styles.heroTitle}>🚀 Start a STEMM Challenge</Text>
          <Text style={styles.heroText}>
            Choose an activity, record results and track your progress.
          </Text>
        </TouchableOpacity>

        <View style={styles.progressCard}>
          <Text style={styles.sectionTitle}>Recent Progress</Text>

          <View style={styles.progressRow}>
            <View style={styles.progressItem}>
              <Text style={styles.progressNumber}>3</Text>
              <Text style={styles.progressLabel}>Activities</Text>
            </View>

            <View style={styles.progressItem}>
              <Text style={styles.progressNumber}>85</Text>
              <Text style={styles.progressLabel}>Score</Text>
            </View>

            <View style={styles.progressItem}>
              <Text style={styles.progressNumber}>#4</Text>
              <Text style={styles.progressLabel}>Rank</Text>
            </View>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Quick Access</Text>

        <View style={styles.grid}>
          <TouchableOpacity style={styles.gridCard} onPress={() => router.push('/activities')}>
            <Text style={styles.gridIcon}>🎯</Text>
            <Text style={styles.gridTitle}>Activities</Text>
            <Text style={styles.gridText}>View all challenges</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.gridCard} onPress={() => router.push('/results')}>
            <Text style={styles.gridIcon}>📊</Text>
            <Text style={styles.gridTitle}>Results</Text>
            <Text style={styles.gridText}>View progress</Text>
          </TouchableOpacity>
        
          <TouchableOpacity style={styles.gridCard} onPress={() => router.push('/reaction')}>
            <Text style={styles.gridIcon}>⚡</Text>
            <Text style={styles.gridTitle}>Reaction</Text>
            <Text style={styles.gridText}>Test response time</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.gridCard} onPress={() => router.push('/earthquake')}>
            <Text style={styles.gridIcon}>🏗️</Text>
            <Text style={styles.gridTitle}>Earthquake</Text>
            <Text style={styles.gridText}>Measure stability</Text>
          </TouchableOpacity>
        
          <TouchableOpacity style={styles.gridCard} onPress={() => router.push('/soundhunter')}>
            <Text style={styles.gridIcon}>🔊</Text>
            <Text style={styles.gridTitle}>Sound Hunter</Text>
            <Text style={styles.gridText}>Record noise + GPS</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.gridCard} onPress={() => router.push('/map')}>
            <Text style={styles.gridIcon}>🗺️</Text>
            <Text style={styles.gridTitle}>Map</Text>
            <Text style={styles.gridText}>GPS locations</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 90 }} />
      </ScrollView>

      <View style={styles.bottomNav}>
        <TouchableOpacity>
          <Text style={styles.activeNav}>🏠 Home</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push('/profile')}>
          <Text style={styles.navItem}>👤 Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push('/settings')}>
          <Text style={styles.navItem}>⚙️ Settings</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  container: {
    flex: 1,
    padding: 22,
  },
  header: {
    marginTop: 38,
    marginBottom: 22,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  appName: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: 'bold',
  },
  welcome: {
    color: '#CBD5E1',
    fontSize: 15,
    marginTop: 4,
  },
  headerIcons: {
    alignItems: 'center',
  },
  smallIcon: {
    backgroundColor: '#1E293B',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 14,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#334155',
  },
  batteryText: {
    color: '#14B8A6',
    fontWeight: 'bold',
  },
  iconText: {
    fontSize: 20,
  },
  heroCard: {
    backgroundColor: '#14B8A6',
    padding: 22,
    borderRadius: 26,
    marginBottom: 18,
  },
  heroLabel: {
    color: '#CCFBF1',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  heroText: {
    color: '#ECFEFF',
    marginTop: 8,
    fontSize: 14,
  },
  progressCard: {
    backgroundColor: '#1E293B',
    padding: 18,
    borderRadius: 22,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#334155',
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressItem: {
    flex: 1,
    alignItems: 'center',
  },
  progressNumber: {
    color: '#38BDF8',
    fontSize: 26,
    fontWeight: 'bold',
  },
  progressLabel: {
    color: '#CBD5E1',
    fontSize: 12,
    marginTop: 4,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridCard: {
    width: '48%',
    backgroundColor: '#1E293B',
    borderRadius: 22,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#334155',
  },
  gridIcon: {
    fontSize: 26,
    marginBottom: 8,
  },
  gridTitle: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  gridText: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 4,
  },
  bottomNav: {
    position: 'absolute',
    bottom: 16,
    left: 22,
    right: 22,
    backgroundColor: '#1E293B',
    borderRadius: 24,
    paddingVertical: 14,
    paddingHorizontal: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#334155',
  },
  activeNav: {
    color: '#14B8A6',
    fontWeight: 'bold',
  },
  navItem: {
    color: '#CBD5E1',
    fontWeight: 'bold',
  },
});