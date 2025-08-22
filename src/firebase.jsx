import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAlnOnXJQJf5q47GthN4YFJAIpnJA-40r8",
  authDomain: "reactapp-auth-cd855.firebaseapp.com",
  projectId: "reactapp-auth-cd855",
  storageBucket: "reactapp-auth-cd855.firebasestorage.app",
  messagingSenderId: "532659279146",
  appId: "1:532659279146:web:aa3aeac3a1267f52a67a53"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
