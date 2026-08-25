const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');
const { resolve: metroResolve } = require('metro-resolver');

/**
 * Expo Metro cannot resolve leaflet's package.json "main"
 * (`dist/leaflet-src.js`) because the resolver appends source
 * extensions onto an already-extensioned path.
 * Always force `leaflet` → `dist/leaflet.js`.
 */
const config = getDefaultConfig(__dirname);

const leafletFile = path.resolve(
  __dirname,
  'node_modules',
  'leaflet',
  'dist',
  'leaflet.js'
);

config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName === 'leaflet') {
    return {
      type: 'sourceFile',
      filePath: leafletFile,
    };
  }

  return metroResolve(context, moduleName, platform);
};

module.exports = config;
