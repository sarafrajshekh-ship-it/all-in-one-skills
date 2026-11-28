#!/usr/bin/env node
/**
 * expo.js - Expo template for the scaffolding engine.
 *
 * Generates a complete Expo starter project using Expo Router (file-based
 * routing) including:
 *   - App.js with Expo router setup
 *   - package.json with Expo, React Native, Expo Router deps
 *   - app.json configuration
 *   - EAS build config (eas.json)
 *   - babel.config.js
 *
 * All output is CommonJS (require / module.exports). Returns an array of
 * { path, contents } file descriptors consumed by scaffold.js.
 */

const path = require('path');

/**
 * Generate the file list for an Expo project.
 *
 * @param {object} options - normalized options from scaffold.js
 * @returns {array} array of { path, contents } descriptors
 */
function generate(options) {
  const projectName = options.projectName || 'MyExpoApp';
  const description = options.description || 'An Expo application';
  const version = options.version || '1.0.0';
  const author = options.author || '';
  const license = options.license || 'MIT';
  const slug = projectName.toLowerCase().replace(/\s+/g, '-');

  const files = [];

  // ---------------------------------------------------------------------------
  // package.json
  // ---------------------------------------------------------------------------
  files.push({
    path: 'package.json',
    contents: JSON.stringify(
      {
        name: slug,
        version: version,
        description: description,
        main: 'node_modules/expo/AppEntry.js',
        scripts: {
          start: 'expo start',
          android: 'expo start --android',
          ios: 'expo start --ios',
          web: 'expo start --web',
          lint: 'expo lint',
          'build:android': 'eas build --platform android',
          'build:ios': 'eas build --platform ios',
        },
        dependencies: {
          expo: '~49.0.0',
          react: '18.2.0',
          'react-native': '0.72.6',
          'expo-router': '~2.0.0',
          'expo-status-bar': '~1.6.0',
          'react-native-safe-area-context': '4.6.3',
        },
        devDependencies: {
          '@babel/core': '^7.20.0',
        },
        private: true,
        author: author,
        license: license,
      },
      null,
      2
    ),
  });

  // ---------------------------------------------------------------------------
  // app.json - Expo application configuration
  // ---------------------------------------------------------------------------
  files.push({
    path: 'app.json',
    contents: JSON.stringify(
      {
        expo: {
          name: projectName,
          slug: slug,
          version: version,
          orientation: 'portrait',
          icon: './assets/icon.png',
          userInterfaceStyle: 'light',
          splash: {
            image: './assets/splash.png',
            resizeMode: 'contain',
            backgroundColor: '#ffffff',
          },
          updates: {
            fallbackToCacheTimeout: 0,
          },
          assetBundlePatterns: ['**/*'],
          ios: {
            supportsTablet: true,
            bundleIdentifier: 'com.example.' + slug,
          },
          android: {
            adaptiveIcon: {
              foregroundImage: './assets/adaptive-icon.png',
              backgroundColor: '#ffffff',
            },
            package: 'com.example.' + slug,
          },
          web: {
            favicon: './assets/favicon.png',
          },
          plugins: [],
          extra: {
            router: {
              origin: false,
            },
            eas: {
              projectId: '',
            },
          },
        },
      },
      null,
      2
    ),
  });

  // ---------------------------------------------------------------------------
  // eas.json - EAS build configuration
  // ---------------------------------------------------------------------------
  files.push({
    path: 'eas.json',
    contents: JSON.stringify(
      {
        cli: {
          version: '>=3.0.0',
        },
        build: {
          development: {
            developmentClient: true,
            distribution: 'internal',
          },
          preview: {
            distribution: 'internal',
          },
          production: {
            autoIncrement: true,
          },
        },
        submit: {
          production: {},
        },
      },
      null,
      2
    ),
  });

  // ---------------------------------------------------------------------------
  // babel.config.js - Babel configuration for Expo
  // ---------------------------------------------------------------------------
  files.push({
    path: 'babel.config.js',
    contents: `/**
 * babel.config.js - Babel configuration for Expo.
 *
 * Transpiles modern JS/JSX for the Expo runtime.
 *
 * @type {import('@babel/core').TransformOptions}
 */

module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
  };
};
`,
  });

  // ---------------------------------------------------------------------------
  // App.js - Expo entry point using Expo Router
  // ---------------------------------------------------------------------------
  files.push({
    path: 'App.js',
    contents: `/**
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
`,
  });

  // ---------------------------------------------------------------------------
  // app/_layout.jsx - Expo Router root layout
  // ---------------------------------------------------------------------------
  files.push({
    path: 'app/_layout.jsx',
    contents: `/**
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
`,
  });

  // ---------------------------------------------------------------------------
  // app/index.jsx - Home route
  // ---------------------------------------------------------------------------
  files.push({
    path: 'app/index.jsx',
    contents: `/**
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
`,
  });

  // ---------------------------------------------------------------------------
  // app/profile.jsx - Profile route
  // ---------------------------------------------------------------------------
  files.push({
    path: 'app/profile.jsx',
    contents: `/**
 * app/profile.jsx - Profile route ("/profile").
 *
 * @flow
 */

import { View, Text, Button, StyleSheet } from 'react-native';
import { Link, useRouter } from 'expo-router';

export default function ProfileScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      <Link href="/">
        <Button title="Go Home" />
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
`,
  });

  // ---------------------------------------------------------------------------
  // README.md
  // ---------------------------------------------------------------------------
  files.push({
    path: 'README.md',
    contents: `# ${projectName}

${description}

An Expo application generated by the all-in-one-skills CLI using Expo Router.

## Getting Started

### Install dependencies

\`\`\`bash
npx expo install
\`\`\`

### Start the development server

\`\`\`bash
npx expo start
\`\`\`

### Run on Android

\`\`\`bash
npx expo start --android
\`\`\`

### Run on iOS

\`\`\`bash
npx expo start --ios
\`\`\`

### Run on web

\`\`\`bash
npx expo start --web
\`\`\`

### Build with EAS

\`\`\`bash
npx eas build --platform android
npx eas build --platform ios
\`\`\`

## Project Structure

- \`App.js\` - Entry point bootstrapping Expo Router
- \`app/_layout.jsx\` - Root layout wrapping all routes
- \`app/index.jsx\` - Home route ("/")
- \`app/profile.jsx\` - Profile route ("/profile")
- \`app.json\` - Expo configuration
- \`eas.json\` - EAS build configuration
- \`babel.config.js\` - Babel configuration
- \`package.json\` - Project metadata and dependencies

## License

${license}
`,
  });

  return files;
}

module.exports = {
  generate,
};
