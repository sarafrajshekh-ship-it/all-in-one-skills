#!/usr/bin/env node
/**
 * react-native.js - React Native template for the scaffolding engine.
 *
 * Generates a complete React Native starter project including:
 *   - App.js with a navigation structure (Stack Navigator)
 *   - package.json with React, React Native, React Navigation deps
 *   - Metro config (metro.config.js)
 *   - babel.config.js
 *   - iOS and Android folder structure placeholders
 *
 * All output is CommonJS (require / module.exports). Returns an array of
 * { path, contents } file descriptors consumed by scaffold.js.
 */

const path = require('path');

/**
 * Generate the file list for a React Native project.
 *
 * @param {object} options - normalized options from scaffold.js
 * @returns {array} array of { path, contents } descriptors
 */
function generate(options) {
  const projectName = options.projectName || 'MyApp';
  const description = options.description || 'A React Native application';
  const version = options.version || '1.0.0';
  const author = options.author || '';
  const license = options.license || 'MIT';

  const files = [];

  // ---------------------------------------------------------------------------
  // package.json
  // ---------------------------------------------------------------------------
  files.push({
    path: 'package.json',
    contents: JSON.stringify(
      {
        name: projectName.toLowerCase().replace(/\s+/g, '-'),
        version: version,
        description: description,
        main: 'node_modules/expo/AppEntry.js',
        scripts: {
          start: 'expo start',
          android: 'expo start --android',
          ios: 'expo start --ios',
          web: 'expo start --web',
          lint: 'eslint .',
        },
        dependencies: {
          react: '18.2.0',
          'react-native': '0.73.6',
          '@react-navigation/native': '^6.1.10',
          '@react-navigation/native-stack': '^6.9.18',
          'react-native-screens': '^3.29.0',
          'react-native-safe-area-context': '^4.7.4',
        },
        devDependencies: {
          '@babel/core': '^7.22.0',
          '@babel/preset-env': '^7.22.0',
          '@react-native/metro-config': '^0.73.6',
          metro: '^0.73.11',
          'metro-config': '^0.73.11',
          'metro-runtime': '^0.73.11',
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
  // App.js - main entry with navigation structure
  // ---------------------------------------------------------------------------
  files.push({
    path: 'App.js',
    contents: `/**
 * App.js - Main entry point for the React Native application.
 *
 * Sets up a React Navigation stack navigator with two screens: Home and
 * Profile. This is the root component registered with AppRegistry.
 *
 * @flow
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'react-native-safe-area-context';
import { SafeAreaView, View, Text, Button, StyleSheet } from 'react-native';

/**
 * HomeScreen - The default landing screen.
 * Navigates to the Profile screen when the button is pressed.
 */
function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.container}>
        <Text style={styles.title}>Home Screen</Text>
        <Button
          title="Go to Profile"
          onPress={() => navigation.navigate('Profile')}
        />
      </View>
    </SafeAreaView>
  );
}

/**
 * ProfileScreen - Displays user profile information.
 * Navigates back to Home when the button is pressed.
 */
function ProfileScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.container}>
        <Text style={styles.title}>Profile Screen</Text>
        <Button title="Go Back" onPress={() => navigation.goBack()} />
      </View>
    </SafeAreaView>
  );
}

const Stack = createNativeStackNavigator();

/**
 * App - Root component. Configures the navigation stack and registers
 * screens under the "Root" and "Profile" route names.
 */
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="Root" component={HomeScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 20,
  },
});
`,
  });

  // ---------------------------------------------------------------------------
  // metro.config.js - Metro bundler configuration
  // ---------------------------------------------------------------------------
  files.push({
    path: 'metro.config.js',
    contents: `/**
 * metro.config.js - Metro bundler configuration for React Native.
 *
 * Metro is the JavaScript bundler that ships with React Native. This file
 * customizes module resolution, file watcher extensions, and transformer
 * settings for the project.
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */

const { getDefaultConfig } = require('@react-native/metro-config');

const config = getDefaultConfig(__dirname);

// Add any extra file extensions Metro should watch/transform here.
// config.resolver.sourceExts.push('sql');

module.exports = config;
`,
  });

  // ---------------------------------------------------------------------------
  // babel.config.js - Babel configuration
  // ---------------------------------------------------------------------------
  files.push({
    path: 'babel.config.js',
    contents: `/**
 * babel.config.js - Babel configuration for React Native.
 *
 * Transpiles modern JS/JSX and Flow syntax down to a version compatible
 * with the React Native runtime and Hermes/JSC.
 *
 * @type {import('@babel/core').TransformOptions}
 */

module.exports = {
  presets: [
    ['module:metro-react-native-babel-preset', { transforms: { importNames: [] } }],
  ],
};
`,
  });

  // ---------------------------------------------------------------------------
  // iOS folder structure placeholders
  // ---------------------------------------------------------------------------
  files.push({
    path: 'ios/' + projectName + '/AppDelegate.h',
    contents: `//
//  AppDelegate.h
//  ${projectName}
//
//  iOS application delegate placeholder.
//  Replace with your generated Xcode project files.
//
#import <UIKit/UIKit.h>

@interface AppDelegate : UIResponder <UIApplicationDelegate>

@property (nonatomic, strong) UIWindow *window;

@end
`,
  });

  files.push({
    path: 'ios/' + projectName + '/AppDelegate.m',
    contents: `//
//  AppDelegate.m
//  ${projectName}
//
//  iOS application delegate placeholder.
//  Replace with your generated Xcode project files.
//
#import "AppDelegate.h"

@implementation AppDelegate

- (BOOL)application:(UIApplication *)application
 didFinishLaunchingWithOptions:(NSDictionary *)launchOptions {
  self.window = [[UIWindow alloc] initWithFrame:[UIScreen mainScreen].bounds];
  UIViewController *rootViewController = [UIViewController new];
  rootViewController.view = [[UIView alloc] initWithFrame:self.window.bounds];
  self.window.rootViewController = rootViewController;
  [self.window makeKeyAndVisible];
  return YES;
}

@end
`,
  });

  files.push({
    path: 'ios/' + projectName + '/Info.plist',
    contents: `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
	<key>CFBundleDevelopmentRegion</key>
	<string>en</string>
	<key>CFBundleDisplayName</key>
	<string>${projectName}</string>
	<key>CFBundleIdentifier</key>
	<string>com.example.${projectName.toLowerCase().replace(/\s+/g, '')}</string>
	<key>CFBundleVersion</key>
	<string>1</string>
	<key>LSRequiresIPhoneOS</key>
	<true/>
</dict>
</plist>
`,
  });

  // ---------------------------------------------------------------------------
  // Android folder structure placeholders
  // ---------------------------------------------------------------------------
  files.push({
    path: 'android/app/src/main/AndroidManifest.xml',
    contents: `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
  package="com.example.${projectName.toLowerCase().replace(/\s+/g, '')}">

  <uses-permission android:name="android.permission.INTERNET" />

  <application
    android:name=".MainApplication"
    android:label="@string/app_name"
    android:icon="@mipmap/ic_launcher"
    android:roundIcon="@mipmap/ic_launcher_round"
    android:allowBackup="false"
    android:theme="@style/AppTheme">
    <activity
      android:name=".MainActivity"
      android:label="@string/app_name"
      android:configChanges="keyboard|keyboardHidden|orientation|screenSize|uiMode"
      android:launchMode="singleTask"
      android:windowSoftInputMode="adjustResize"
      android:exported="true">
      <intent-filter>
        <action android:name="android.intent.action.MAIN" />
        <category android:name="android.intent.category.LAUNCHER" />
      </intent-filter>
    </activity>
  </application>
</manifest>
`,
  });

  files.push({
    path: 'android/app/src/main/java/com/example/' +
      projectName.toLowerCase().replace(/\s+/g, '') + '/MainActivity.java',
    contents: `package com.example.${projectName.toLowerCase().replace(/\s+/g, '')};

import com.facebook.react.ReactActivity;

public class MainActivity extends ReactActivity {
  /**
   * Returns the name of the main component registered from JavaScript.
   */
  @Override
  protected String getMainComponentName() {
    return "${projectName}";
  }
}
`,
  });

  files.push({
    path: 'android/app/build.gradle',
    contents: `apply plugin: "com.android.application"

apply plugin: "com.facebook.react"

android {
    compileSdkVersion 33

    defaultConfig {
        applicationId "com.example.${projectName.toLowerCase().replace(/\s+/g, '')}"
        minSdkVersion 21
        targetSdkVersion 33
        versionCode 1
        versionName "${version}"
    }
    signingConfigs {
        debug {
            storeFile file("debug.keystore")
            storePassword "android"
            keyAlias "androiddebugkey"
            keyPassword "android"
        }
    }
    buildTypes {
        debug {
            signingConfig signingConfigs.debug
        }
        release {
            signingConfig signingConfigs.debug
            minifyEnabled false
            proguardFiles getDefaultProguardFile("proguard-android.txt"), "proguard-rules.pro"
        }
    }
}

dependencies {
    implementation "com.facebook.react:react-native:+"  // From node_modules
}
`,
  });

  files.push({
    path: 'android/settings.gradle',
    contents: `rootProject.name = "${projectName}"

include ':app'
`,
  });

  // ---------------------------------------------------------------------------
  // README.md
  // ---------------------------------------------------------------------------
  files.push({
    path: 'README.md',
    contents: `# ${projectName}

${description}

A React Native application generated by the all-in-one-skills CLI.

## Getting Started

### Install dependencies

\`\`\`bash
npm install
\`\`\`

### Run on Android

\`\`\`bash
npm run android
\`\`\`

### Run on iOS

\`\`\`bash
npm run ios
\`\`\`

### Start Metro bundler

\`\`\`bash
npm start
\`\`\`

## Project Structure

- \`App.js\` - Root component with navigation structure
- \`metro.config.js\` - Metro bundler configuration
- \`babel.config.js\` - Babel configuration
- \`ios/\` - iOS project files (placeholders)
- \`android/\` - Android project files (placeholders)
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
