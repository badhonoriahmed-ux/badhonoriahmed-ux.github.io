/* Firebase settings for push reminders. These values are public (they only identify the project).
   From Firebase console → Project settings → General → Your apps → Web app → "firebaseConfig",
   and Project settings → Cloud Messaging → Web Push certificates → "Key pair". */
self.POSM_FIREBASE = {
  config: {
    apiKey: 'AIzaSyDilEUUxQB4HiuUgS7xaQsMZg4sZrkqT-s',
    authDomain: 'posm-tracker-2a3fa.firebaseapp.com',
    projectId: 'posm-tracker-2a3fa',
    storageBucket: 'posm-tracker-2a3fa.firebasestorage.app',
    messagingSenderId: '966401180750',
    appId: '1:966401180750:web:77956aad44f33cf133ef1f'
  },
  vapidKey: 'BKVNvcIULxXJU1fR3nj5IMzZvVz9aNtAXAkPCpJNAdafJIa-Bhxf_5Hasz_sDytNWugco779lqG_yMrEsIyGEl0'
};
self.POSM_FIREBASE.ready = self.POSM_FIREBASE.config.apiKey !== 'PASTE' && self.POSM_FIREBASE.vapidKey !== 'PASTE';
