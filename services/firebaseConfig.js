import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCoDElVwh7ckhUWVSWRJjGKPY-2QaELHWI",
  authDomain: "stemm-lab-app-cdf39.firebaseapp.com",
  projectId: "stemm-lab-app-cdf39",
  storageBucket: "stemm-lab-app-cdf39.firebasestorage.app",
  messagingSenderId: "270150844171",
  appId: "1:270150844171:web:faa7a54316ff25b4d5ac0e",
  measurementId: "G-F24G102FX9"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);