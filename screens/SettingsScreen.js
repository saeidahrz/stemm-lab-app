import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Switch,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { router } from 'expo-router';

export default function SettingsScreen() {
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [offlineMode, setOfflineMode] = useState(true);
  const [batteryWarning, setBatteryWarning] = useState(true);

  const theme = darkMode
    ? {
        background: '#0F172A',
        card: '#1E293B',
        text: '#FFFFFF',
        secondary: '#CBD5E1',
      }
    : {
        background: '#F5F7FA',
        card: '#FFFFFF',
        text: '#1E293B',
        secondary: '#64748B',
      };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.background }}
      contentContainerStyle={{ paddingBottom: 100 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.container}>
        <Text style={[styles.title, { color: theme.text }]}>
          ⚙️ Settings
        </Text>

        <View
          style={[
            styles.card,
            { backgroundColor: theme.card },
          ]}
        >
          <View style={styles.settingRow}>
            <Text
              style={[
                styles.settingText,
                { color: theme.text },
              ]}
            >
              Notifications
            </Text>

            <Switch
              value={notifications}
              onValueChange={setNotifications}
            />
          </View>

          <View style={styles.settingRow}>
            <Text
              style={[
                styles.settingText,
                { color: theme.text },
              ]}
            >
              Offline Mode
            </Text>

            <Switch
              value={offlineMode}
              onValueChange={setOfflineMode}
            />
          </View>

          <View style={styles.settingRow}>
            <Text
              style={[
                styles.settingText,
                { color: theme.text },
              ]}
            >
              Battery Warning
            </Text>

            <Switch
              value={batteryWarning}
              onValueChange={setBatteryWarning}
            />
          </View>

          <View style={styles.settingRow}>
            <Text
              style={[
                styles.settingText,
                { color: theme.text },
              ]}
            >
              Dark Mode (Settings Only)
            </Text>

            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
            />
          </View>
        </View>

        <View
          style={[
            styles.card,
            { backgroundColor: theme.card },
          ]}
        >
          <Text
            style={[
              styles.sectionTitle,
              { color: theme.text },
            ]}
          >
            Technical Features
          </Text>

          <TouchableOpacity
            style={styles.featureButton}
            onPress={() => router.push('/sqlite')}
          >
            <Text style={styles.featureText}>
              💾 Offline Storage (SQLite)
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.featureButton}
            onPress={() => router.push('/taskmanager')}
          >
            <Text style={styles.featureText}>
              ⚙️ Task Manager
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.featureButton}
            onPress={() => router.push('/admob')}
          >
            <Text style={styles.featureText}>
              📢 AdMob Demonstration
            </Text>
          </TouchableOpacity>
        </View>

        <View
          style={[
            styles.card,
            { backgroundColor: theme.card },
          ]}
        >
          <Text
            style={[
              styles.sectionTitle,
              { color: theme.text },
            ]}
          >
            Implemented Features
          </Text>

          <Text
            style={[
              styles.infoText,
              { color: theme.secondary },
            ]}
          >
            ✓ Firebase Authentication
          </Text>

          <Text
            style={[
              styles.infoText,
              { color: theme.secondary },
            ]}
          >
            ✓ Firestore Database
          </Text>

          <Text
            style={[
              styles.infoText,
              { color: theme.secondary },
            ]}
          >
            ✓ GPS Location Services
          </Text>

          <Text
            style={[
              styles.infoText,
              { color: theme.secondary },
            ]}
          >
            ✓ Notifications
          </Text>

          <Text
            style={[
              styles.infoText,
              { color: theme.secondary },
            ]}
          >
            ✓ Battery Monitoring
          </Text>

          <Text
            style={[
              styles.infoText,
              { color: theme.secondary },
            ]}
          >
            ✓ SQLite Offline Storage
          </Text>

          <Text
            style={[
              styles.infoText,
              { color: theme.secondary },
            ]}
          >
            ✓ Parallel Programming
          </Text>

          <Text
            style={[
              styles.infoText,
              { color: theme.secondary },
            ]}
          >
            ✓ AdMob Integration
          </Text>
        </View>

        <TouchableOpacity style={styles.versionButton}>
          <Text style={styles.versionText}>
            SciQuest v1.0
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
  },

  title: {
    fontSize: 34,
    fontWeight: 'bold',
    marginTop: 42,
    marginBottom: 20,
  },

  card: {
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
  },

  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
  },

  settingText: {
    fontSize: 16,
    fontWeight: '600',
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  featureButton: {
    backgroundColor: '#14B8A6',
    padding: 16,
    borderRadius: 16,
    marginTop: 10,
  },

  featureText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    textAlign: 'center',
  },

  infoText: {
    marginVertical: 4,
  },

  versionButton: {
    backgroundColor: '#2563EB',
    padding: 16,
    borderRadius: 18,
    marginTop: 10,
  },

  versionText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});