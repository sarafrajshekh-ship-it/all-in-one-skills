/**
 * app/_layout.jsx - Root layout for Expo Router.
 *
 * Every route in the app is wrapped by this layout. Provides shared UI
 * (providers, navigation, theme) and renders children via <Slot />.
 *
 * @flow
 */

import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, View, Text, StyleSheet } from 'react-native';
import { Slot } from 'expo-router';

export default function RootLayout() {
  const [fontLoaded, setFontLoaded] = useState(false);

  useEffect(() => {
    setFontLoaded(true);
  }, []);

  if (!fontLoaded) {
    return null;
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      <Stack.Navigator>
        <Stack.Screen
          options={{
            headerShown: false,
          }}
        >
          <Slot />
        </Stack.Screen>
      </Stack.Navigator>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
