const path = require('path');
const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('metro-config').MetroConfig}
 */
const config = {
  resolver: {
    extraNodeModules: {
      'react-native-gesture-handler': path.resolve(__dirname, 'src/shims/react-native-gesture-handler.js'),
    },
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
