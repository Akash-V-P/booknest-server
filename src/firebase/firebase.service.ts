// import { Injectable, OnModuleInit } from '@nestjs/common';
// import * as admin from 'firebase-admin';
// import serviceAccount from '../firebase-service-account.json';

// @Injectable()
// export class FirebaseService implements OnModuleInit {
//   private firebaseApp: admin.app.App;
//   private firestore: FirebaseFirestore.Firestore;

//   onModuleInit() {
//     if (!admin.apps.length) {
//       this.firebaseApp = admin.initializeApp({
//         credential: admin.credential.cert(
//           serviceAccount as admin.ServiceAccount,
//         ),
//       });
//     } else {
//       this.firebaseApp = admin.app();
//     }

//     this.firestore = this.firebaseApp.firestore();
//   }

//   getFirestore(): FirebaseFirestore.Firestore {
//     return this.firestore;
//   }
// }

// import { Injectable } from '@nestjs/common';
// import * as admin from 'firebase-admin';
// import serviceAccount from '../firebase-service-account.json';

// @Injectable()
// export class FirebaseService {
//   private readonly firebaseApp: admin.app.App;
//   private readonly firestore: FirebaseFirestore.Firestore;

//   constructor() {
//     if (!admin.apps.length) {
//       this.firebaseApp = admin.initializeApp({
//         credential: admin.credential.cert(
//           serviceAccount as admin.ServiceAccount,
//         ),
//       });
//     } else {
//       this.firebaseApp = admin.app();
//     }

//     this.firestore = this.firebaseApp.firestore();
//   }

//   getFirestore(): FirebaseFirestore.Firestore {
//     return this.firestore;
//   }
// }

// src/firebase/firebase.service.ts
import { Injectable } from '@nestjs/common';
import { firestore, auth, storage } from './firebase-admin.config';

@Injectable()
export class FirebaseService {
  getFirestore() {
    return firestore;
  }

  getAuth() {
    return auth;
  }

  getStorage() {
    return storage;
  }

  async verifyIdToken(idToken: string) {
    return await auth.verifyIdToken(idToken);
  }
}
