import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.sanctum.world',
  appName: 'Sanctum',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
  android: {
    backgroundColor: '#14161B',
  },
  ios: {
    backgroundColor: '#14161B',
    contentInset: 'always',
  },
};

export default config;
