import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.cypherconnect.app',
  appName: 'CypherConnect',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
};

export default config;
