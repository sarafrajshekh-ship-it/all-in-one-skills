/**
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
