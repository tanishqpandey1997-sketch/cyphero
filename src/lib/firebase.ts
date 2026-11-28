import { initializeApp } from "firebase/app";
import { getAuth, indexedDBLocalPersistence, initializeAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { Capacitor } from "@capacitor/core";

// Firebase web config for the cypherconnect-new-prod project. These values
// identify the project; they are not secrets. Access is controlled by
// firestore.rules and Firebase Auth.
const firebaseConfig = {
  apiKey: "AIzaSyCoiiV5MGqzFaDOEtfUJUEAn9zmMvpcMIs",
  authDomain: "cypherconnect-new-prod.firebaseapp.com",
  projectId: "cypherconnect-new-prod",
  storageBucket: "cypherconnect-new-prod.firebasestorage.app",
  messagingSenderId: "825178496416",
  appId: "1:825178496416:web:5380ba80f5e3a3bbaf58c5",
};

export const app = initializeApp(firebaseConfig);

// In the native app's WebView the default auth setup tries to load an iframe
// that WKWebView blocks, so use IndexedDB persistence directly there.
export const auth = Capacitor.isNativePlatform()
  ? initializeAuth(app, { persistence: indexedDBLocalPersistence })
  : getAuth(app);

export const db = getFirestore(app);
