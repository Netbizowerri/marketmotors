import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDskj6mzzKSa2soVvocgKen1Wb-1uunlO4",
  authDomain: "studio-4008279442-a8a2e.firebaseapp.com",
  projectId: "studio-4008279442-a8a2e",
  storageBucket: "studio-4008279442-a8a2e.firebasestorage.app",
  messagingSenderId: "246957826869",
  appId: "1:246957826869:web:c7d0179a63d34aea68627c"
};

let app;
let auth;
let db;

try {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
  console.log("Firebase initialized successfully");
} catch (error) {
  console.error("Firebase initialization error:", error);
}

export { auth, db };