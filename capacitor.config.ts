import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.cypherconnect.app',
  appName: 'CypherConnect',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
  backgroundColor: '#000000',
  plugins: {
    // Native launch screen: logo on black, matching the app's first frame.
    // The app hides it itself as soon as React has rendered (see main.tsx),
    // so it never adds waiting time; launchShowDuration is only a fallback.
    SplashScreen: {
      launchShowDuration: 3000,
      launchAutoHide: false,
      launchFadeOutDuration: 250,
      backgroundColor: '#000000',
      showSpinner: false,
      androidScaleType: 'CENTER_CROP',
      splashFullScreen: false,
      splashImmersive: false,
    },
  },
};

export default config;
