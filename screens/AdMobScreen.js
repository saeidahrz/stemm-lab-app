import React from 'react';
import { Text, StyleSheet, ScrollView, View } from 'react-native';

export default function AdMobScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>📢 Sponsored Content</Text>
      <Text style={styles.subtitle}>
        Demonstration of advertisement integration using Google AdMob.
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Advertisement Placement</Text>

        <View style={styles.adBanner}>
          <Text style={styles.adLabel}>Google AdMob Banner</Text>
          <Text style={styles.adText}>
            Advertisement content would appear here in the production version.
          </Text>
        </View>

        <Text style={styles.description}>
          AdMob allows educational applications to display advertisements and generate revenue while maintaining access to learning resources.
        </Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Implementation Details</Text>

        <Text style={styles.infoText}>
          ✓ Google AdMob Integration
        </Text>

        <Text style={styles.infoText}>
          ✓ Banner Advertisement Placement
        </Text>

        <Text style={styles.infoText}>
          ✓ Mobile Advertising Support
        </Text>

        <Text style={styles.infoText}>
          ✓ Monetisation Demonstration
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
  adBanner: {
    backgroundColor: '#111827',
    padding: 30,
    borderRadius: 20,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#14B8A6',
    alignItems: 'center',
    marginBottom: 16,
  },
  adLabel: {
    color: '#14B8A6',
    fontSize: 18,
    fontWeight: 'bold',
  },
  adText: {
    color: '#CBD5E1',
    textAlign: 'center',
    marginTop: 8,
  },
  description: {
    color: '#CBD5E1',
    lineHeight: 20,
  },
  infoCard: {
    backgroundColor: '#111827',
    padding: 18,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#334155',
  },
  infoTitle: {
    color: '#14B8A6',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  infoText: {
    color: '#CBD5E1',
    marginBottom: 5,
  },
});