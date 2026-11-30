/* Firebase settings for push reminders. These values are public (they only identify the project).
   From Firebase console → Project settings → General → Your apps → Web app → "firebaseConfig",
   and Project settings → Cloud Messaging → Web Push certificates → "Key pair". */
self.POSM_FIREBASE = {
  config: {
    apiKey: 'PASTE',
    authDomain: 'PASTE',
    projectId: 'PASTE',
    storageBucket: 'PASTE',
    messagingSenderId: 'PASTE',
    appId: 'PASTE'
  },
  vapidKey: 'PASTE'
};
self.POSM_FIREBASE.ready = self.POSM_FIREBASE.config.apiKey !== 'PASTE' && self.POSM_FIREBASE.vapidKey !== 'PASTE';
