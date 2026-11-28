/**
 * app/index.jsx - Home route ("/").
 *
 * The index file maps to the root route. Expo Router uses file-based
 * routing: app/index.jsx -> /, app/profile.jsx -> /profile, etc.
 *
 * @flow
 */

import { useEffect, useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { Link, useRouter } from 'expo-router';

export default function IndexScreen() {
  const router = useRouter();
  const [greeting, setGreeting] = useState('Welcome to Expo Router');

  useEffect(() => {
    setGreeting('Welcome to Expo Router');
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{greeting}</Text>
      <Link href="/profile">
        <Button title="Go to Profile" />
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#111818',
  },
});
