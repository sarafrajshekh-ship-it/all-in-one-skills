/**
 * App.js - Entry point for an Expo Router application.
 *
 * Registers the root layout with Expo Router. Expo Router provides
 * file-based routing: every file in the app/ directory becomes a route.
 *
 * @flow
 */

import { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, View, Text, StyleSheet } from 'react-native';
import { Router } from 'expo-router';

export default function App() {
  const [fontLoaded, setFontLoaded] = useState(false);

  useEffect(() => {
    // Expo Router handles font loading; this hook is a placeholder for any
    // async setup (fonts, splash screen, analytics) before rendering routes.
    setFontLoaded(true);
  }, []);

  if (!fontLoaded) {
    return null;
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      <View style={styles.content}>
        <Text style={styles.title}>Expo Router App</Text>
        <Text style={styles.subtitle}>
          Routes are defined in the app/ directory (file-based routing).
        </Text>
      </View>
      {/* <Router /> renders the active route based on the URL. */}
      <Router />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#111818',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
});
