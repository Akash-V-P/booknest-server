// import * as admin from 'firebase-admin';

// admin.initializeApp({
//   credential: admin.credential.cert(
//     require('../../path-to-your-service-account.json'),
//   ),
//   //use cert(...) if using a service account JSON
// });

// export { admin };

// import { ServiceAccount } from 'firebase-admin';
// import * as admin from 'firebase-admin';
// import serviceAccountJson from '../firebase-service-account.json';

// const serviceAccount = serviceAccountJson as ServiceAccount;

// admin.initializeApp({
//   credential: admin.credential.cert(serviceAccount),
// });

// export { admin };

// src/config/firebase-admin.config.ts
import * as admin from 'firebase-admin';
import * as serviceAccount from '../firebase-service-account.json';

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount as admin.ServiceAccount),
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
});

export const firestore = admin.firestore();
export const auth = admin.auth();
export const storage = admin.storage().bucket();
