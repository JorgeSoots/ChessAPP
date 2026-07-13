// services/firebase.js

import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  initializeAuth,
  getReactNativePersistence,
  getAuth
} from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { initializeFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBzaftQFaje1YZZ13iYyGXBIbQJ_DM0_yw",
  authDomain: "chessapp-5d473.firebaseapp.com",
  projectId: "chessapp-5d473",
  storageBucket: "chessapp-5d473.appspot.com",
  messagingSenderId: "2069372969",
  appId: "1:2069372969:web:7b8643729aca2696a57c38",
  measurementId: "G-39MVSM78J2"
};

// 🔄 Inicializa la app solo una vez
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// 🔐 Inicializa Auth con persistencia (sin duplicar)
let auth;
try {
  auth = getAuth(app);
} catch (e) {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage)
  });
}

// 📦 Inicializa Firestore con compatibilidad de red
const db = initializeFirestore(app, {
  experimentalForceLongPolling: true
});

export { db, auth };