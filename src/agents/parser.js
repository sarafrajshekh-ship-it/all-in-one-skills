#!/usr/bin/env node
/**
 * parser.js
 *
 * Natural language idea parser for the All-in-One Skills AI agent layer.
 *
 * Takes a free-form natural language string describing a user's app idea and
 * extracts structured fields using rule-based keyword matching (no external
 * API required). Falls back gracefully when input is ambiguous.
 *
 * Exports:
 *   - parseIdea(input) -> { projectType, platform, features, techStack, complexity, targetAudience, monetization, rawInput }
 *
 * Uses CommonJS (require/module.exports).
 */

'use strict';

// ---------------------------------------------------------------------------
// Keyword dictionaries for rule-based classification.
// ---------------------------------------------------------------------------

/** Project type keywords -> canonical project type. */
const PROJECT_TYPE_KEYWORDS = {
  mobile: ['mobile', 'app', 'ios', 'android', 'iphone', 'ipad', 'tablet', 'phone'],
  web: ['web', 'website', 'webapp', 'web app', 'browser', 'frontend', 'spa'],
  saas: ['saas', 'software as a service', 'subscription', 'billing', 'platform', 'api service', 'web service'],
  game: ['game', 'gaming', 'unity', 'unreal', 'gamedev', 'play', 'player', 'level', '2d', '3d'],
};

/** Platform keywords -> canonical platform. */
const PLATFORM_KEYWORDS = {
  ios: ['ios', 'iphone', 'ipad', 'apple', 'macos', 'swift', 'objective-c'],
  android: ['android', 'kotlin', 'java', 'google play', 'samsung', 'pixel'],
  both: ['both', 'cross-platform', 'cross platform', 'hybrid', 'react native', 'flutter', 'xamarin'],
  web: ['web', 'browser', 'website', 'pwa', 'progressive web'],
};

/** Tech stack keywords -> canonical tech stack entry. */
const TECH_STACK_KEYWORDS = {
  react: ['react', 'reactjs', 'react.js'],
  vue: ['vue', 'vuejs', 'vue.js'],
  angular: ['angular', 'angularjs'],
  nodejs: ['node', 'nodejs', 'node.js', 'express'],
  python: ['python', 'django', 'flask', 'fastapi'],
  ruby: ['ruby', 'rails', 'rubyonrails'],
  php: ['php', 'laravel', 'symfony'],
  java: ['java', 'spring', 'spring boot'],
  go: ['go', 'golang'],
  rust: ['rust'],
  swift: ['swift', 'swiftui'],
  kotlin: ['kotlin'],
  flutter: ['flutter', 'dart'],
  reactnative: ['react native', 'reactnative'],
  unity: ['unity'],
  unreal: ['unreal', 'unreal engine'],
  postgresql: ['postgres', 'postgresql'],
  mysql: ['mysql'],
  mongodb: ['mongodb', 'mongo'],
  redis: ['redis'],
  aws: ['aws', 'amazon web services'],
  gcp: ['gcp', 'google cloud'],
  azure: ['azure'],
  docker: ['docker'],
  kubernetes: ['kubernetes', 'k8s'],
  graphql: ['graphql'],
  rest: ['rest', 'restful', 'rest api'],
  typescript: ['typescript', 'ts'],
  javascript: ['javascript', 'js', 'ecmascript'],
  tailwind: ['tailwind', 'tailwindcss'],
  nextjs: ['nextjs', 'next.js'],
  nuxt: ['nuxt', 'nuxt.js'],
  svelte: ['svelte'],
  firebase: ['firebase'],
  supabase: ['supabase'],
};

/** Complexity indicators. */
const COMPLEXITY_KEYWORDS = {
  simple: ['simple', 'basic', 'easy', 'minimal', 'mvp', 'prototype', 'small', 'straightforward'],
  medium: ['medium', 'moderate', 'intermediate', 'standard', 'average'],
  complex: ['complex', 'complicated', 'advanced', 'enterprise', 'large', 'scalable', 'sophisticated', 'full-featured'],
};

/** Target audience hints. */
const TARGET_AUDIENCE_KEYWORDS = {
  consumers: ['consumer', 'consumers', 'end user', 'end users', 'b2c', 'general public', 'people'],
  businesses: ['business', 'businesses', 'enterprise', 'enterprises', 'b2b', 'company', 'companies', 'team', 'teams'],
  developers: ['developer', 'developers', 'dev', 'engineer', 'engineers', 'coder', 'programmer', 'api', 'sdk'],
  students: ['student', 'students', 'education', 'learning', 'school', 'university', 'learner'],
  creatives: ['creative', 'creatives', 'designer', 'designers', 'artist', 'artists', 'creator'],
};

/** Monetization hints. */
const MONETIZATION_KEYWORDS = {
  subscription: ['subscription', 'monthly', 'yearly', 'recurring', 'membership', 'saas', 'tier'],
  freemium: ['freemium', 'free tier', 'free version', 'premium', 'paid features'],
  ads: ['ads', 'advertising', 'ad', 'sponsorship', 'sponsor'],
  paid: ['paid', 'purchase', 'buy', 'one-time', 'one time', 'license', 'price', 'cost'],
  free: ['free', 'open source', 'no cost', 'non-profit', 'nonprofit'],
  transaction: ['transaction', 'commission', 'fee', 'marketplace', 'e-commerce', 'ecommerce', 'store'],
};

// ---------------------------------------------------------------------------
// Helper utilities.
// ---------------------------------------------------------------------------

/**
 * Normalizes a string for case-insensitive keyword matching.
 *
 * @param {string} str
 * @returns {string}
 */
function normalize(str) {
  return String(str || '').toLowerCase();
}

/**
 * Checks whether any keyword from the list appears in the text.
 *
 * @param {string} text - Normalized (lowercased) text to search within.
 * @param {string[]} keywords - Keywords to look for.
 * @returns {boolean}
 */
function containsAny(text, keywords) {
  return keywords.some((kw) => text.includes(kw.toLowerCase()));
}

/**
 * Extracts all matching keywords from a dictionary based on the text.
 *
 * @param {string} text - Normalized (lowercased) text to search within.
 * @param {Object.<string, string[]>} dictionary - Map of canonical value -> keywords.
 * @returns {string[]} Unique matched canonical values, preserving dictionary order.
 */
function extractMatches(text, dictionary) {
  const matches = [];
  for (const [canonical, keywords] of Object.entries(dictionary)) {
    if (containsAny(text, keywords)) {
      matches.push(canonical);
    }
  }
  return matches;
}

/**
 * Determines project type from text. Defaults to "web" when nothing matches.
 *
 * @param {string} text
 * @returns {string}
 */
function inferProjectType(text) {
  const matches = extractMatches(text, PROJECT_TYPE_KEYWORDS);
  if (matches.length === 0) return 'web';
  // Priority order if multiple match: prefer the first dictionary-order match.
  return matches[0];
}

/**
 * Determines platform(s) from text and project type.
 *
 * @param {string} text
 * @param {string} projectType
 * @returns {string} 'ios' | 'android' | 'both' | 'web'
 */
function inferPlatform(text, projectType) {
  const matches = extractMatches(text, PLATFORM_KEYWORDS);

  // If both iOS and Android are mentioned explicitly, return "both".
  const hasIos = matches.includes('ios');
  const hasAndroid = matches.includes('android');
  if (hasIos && hasAndroid) return 'both';

  if (matches.includes('both')) return 'both';
  if (hasIos) return 'ios';
  if (hasAndroid) return 'android';
  if (matches.includes('web')) return 'web';

  // Fall back based on project type.
  if (projectType === 'mobile') return 'both';
  return 'web';
}

/**
 * Extracts a deduplicated list of features from the text.
 *
 * @param {string} text
 * @returns {string[]}
 */
function extractFeatures(text) {
  const featureKeywords = [
    'authentication', 'auth', 'login', 'signup', 'register', 'sign in', 'sign up',
    'payment', 'payments', 'stripe', 'billing', 'checkout',
    'notifications', 'push notification', 'email notification',
    'search', 'searching', 'filter', 'filtering',
    'chat', 'messaging', 'real-time', 'realtime', 'websocket',
    'user profile', 'profile', 'account', 'settings',
    'admin', 'dashboard', 'analytics', 'reporting',
    'upload', 'file upload', 'image upload', 'document',
    'social', 'share', 'sharing', 'like', 'comment', 'follow',
    'geolocation', 'map', 'location', 'gps',
    'camera', 'photo', 'video', 'media',
    'offline', 'sync', 'synchronization',
    'calendar', 'scheduling', 'appointment', 'booking',
    'ecommerce', 'e-commerce', 'store', 'cart', 'product', 'catalog',
    'blog', 'cms', 'content management',
    'multi-language', 'i18n', 'internationalization', 'translation',
    'dark mode', 'theme', 'theming',
    'accessibility', 'a11y',
    'api', 'integration', 'webhook', 'third-party',
    'machine learning', 'ai', 'ml', 'recommendation', 'prediction',
  ];

  const found = [];
  for (const kw of featureKeywords) {
    if (text.includes(kw.toLowerCase()) && !found.includes(kw)) {
      found.push(kw);
    }
  }

  // Normalize common aliases for consistency.
  const normalized = found.map((f) => {
    if (['login', 'signup', 'register', 'sign in', 'sign up'].includes(f)) return 'authentication';
    if (f === 'auth') return 'authentication';
    if (['payments', 'billing', 'checkout'].includes(f)) return 'payments';
    if (['push notification', 'email notification'].includes(f)) return 'notifications';
    if (['real-time', 'realtime', 'websocket'].includes(f)) return 'real-time';
    if (['user profile', 'profile', 'account', 'settings'].includes(f)) return 'user-profile';
    if (f === 'admin') return 'admin-dashboard';
    if (['analytics', 'reporting'].includes(f)) return 'analytics';
    if (['file upload', 'image upload', 'document'].includes(f)) return 'file-upload';
    if (['social', 'share', 'sharing', 'like', 'comment', 'follow'].includes(f)) return 'social-sharing';
    if (['geolocation', 'map', 'location', 'gps'].includes(f)) return 'geolocation';
    if (['camera', 'photo', 'video', 'media'].includes(f)) return 'media';
    if (['offline', 'sync', 'synchronization'].includes(f)) return 'offline-sync';
    if (['calendar', 'scheduling', 'appointment', 'booking'].includes(f)) return 'calendar';
    if (['ecommerce', 'e-commerce', 'store', 'cart', 'product', 'catalog'].includes(f)) return 'ecommerce';
    if (['blog', 'cms', 'content management'].includes(f)) return 'content-management';
    if (['multi-language', 'i18n', 'internationalization', 'translation'].includes(f)) return 'multi-language';
    if (['dark mode', 'theme', 'theming'].includes(f)) return 'theming';
    if (f === 'accessibility') return 'accessibility';
    if (['api', 'integration', 'webhook', 'third-party'].includes(f)) return 'api-integration';
    if (['machine learning', 'ai', 'ml', 'recommendation', 'prediction'].includes(f)) return 'ai-ml';
    return f;
  });

  // Deduplicate after normalization, preserving order.
  const seen = new Set();
  const unique = [];
  for (const f of normalized) {
    if (!seen.has(f)) {
      seen.add(f);
      unique.push(f);
    }
  }

  return unique;
}

/**
 * Extracts tech stack preferences from the text.
 *
 * @param {string} text
 * @returns {string[]}
 */
function extractTechStack(text) {
  return extractMatches(text, TECH_STACK_KEYWORDS);
}

/**
 * Determines complexity from text. Defaults to "medium".
 *
 * @param {string} text
 * @returns {string} 'simple' | 'medium' | 'complex'
 */
function inferComplexity(text) {
  // Check explicit complexity keywords first.
  for (const level of ['complex', 'medium', 'simple']) {
    if (containsAny(text, COMPLEXITY_KEYWORDS[level])) {
      return level;
    }
  }

  // Heuristic: count feature count as a complexity signal.
  // We can't call extractFeatures here (circular), but we can count keyword hits.
  const allFeatures = extractFeatures(text);
  if (allFeatures.length >= 8) return 'complex';
  if (allFeatures.length >= 4) return 'medium';
  return 'simple';
}

/**
 * Infers target audience from text.
 *
 * @param {string} text
 * @returns {string[]}
 */
function extractTargetAudience(text) {
  return extractMatches(text, TARGET_AUDIENCE_KEYWORDS);
}

/**
 * Infers monetization model from text.
 *
 * @param {string} text
 * @returns {string[]}
 */
function extractMonetization(text) {
  return extractMatches(text, MONETIZATION_KEYWORDS);
}

// ---------------------------------------------------------------------------
// Public API.
// ---------------------------------------------------------------------------

/**
 * Parses a natural language app idea into a structured specification.
 *
 * @param {string} input - The user's natural language app idea.
 * @returns {{
 *   projectType: string,
 *   platform: string,
 *   features: string[],
 *   techStack: string[],
 *   complexity: string,
 *   targetAudience: string[],
 *   monetization: string[],
 *   rawInput: string
 * }}
 * @throws {TypeError} If input is not a string.
 */
function parseIdea(input) {
  if (typeof input !== 'string') {
    throw new TypeError('parser.parseIdea: "input" must be a string.');
  }

  const trimmed = input.trim();
  if (trimmed.length === 0) {
    // Return a sensible empty/default structure for blank input.
    return {
      projectType: 'web',
      platform: 'web',
      features: [],
      techStack: [],
      complexity: 'simple',
      targetAudience: [],
      monetization: [],
      rawInput: input,
    };
  }

  const text = normalize(trimmed);

  const projectType = inferProjectType(text);
  const platform = inferPlatform(text, projectType);
  const features = extractFeatures(text);
  const techStack = extractTechStack(text);
  const complexity = inferComplexity(text);
  const targetAudience = extractTargetAudience(text);
  const monetization = extractMonetization(text);

  return {
    projectType,
    platform,
    features,
    techStack,
    complexity,
    targetAudience,
    monetization,
    rawInput: trimmed,
  };
}

module.exports = { parseIdea };
