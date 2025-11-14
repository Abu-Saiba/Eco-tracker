import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyAgGn3cLpnn2hhzZp30HaCaOXUwcrCOoGM",
  authDomain: "ecotracker-84800.firebaseapp.com",
  projectId: "ecotracker-84800",
  storageBucket: "ecotracker-84800.firebasestorage.app",
  messagingSenderId: "369941076610",
  appId: "1:369941076610:web:eb4f054afb6b41c479329b",
  measurementId: "G-3XWZ38Q7YT"
};

const app = initializeApp(firebaseConfig);


export const db = getFirestore(app);  
export const auth = getAuth(app);     

export default app;