import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Your web app's Firebase configuration
// In a real app, replace these with ENV variables
const firebaseConfig = {
  apiKey: "MOCK_API_KEY",
  authDomain: "nutrisnapai-mock.firebaseapp.com",
  projectId: "nutrisnapai-mock",
  storageBucket: "nutrisnapai-mock.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abcdef123456"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export const loginAnonymously = async () => {
  try {
    await signInAnonymously(auth);
    console.log("User signed in anonymously");
  } catch (error) {
    console.error("Firebase Auth Error", error);
  }
};

export { auth, db };
