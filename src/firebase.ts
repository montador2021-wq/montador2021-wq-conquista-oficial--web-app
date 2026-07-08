import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth, signInAnonymously } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyAjJn7_z0R8qv9Qzb25qfPlzmD8RrkBr4w",
  authDomain: "vc-quantum-crm.firebaseapp.com",
  projectId: "vc-quantum-crm",
  storageBucket: "vc-quantum-crm.firebasestorage.app",
  messagingSenderId: "636001799609",
  appId: "1:636001799609:web:d670083b209d093f2e3a68"
};

const app = initializeApp(firebaseConfig);
const databaseId = "ai-studio-oficialconquista-5c781369-fab7-4cee-a448-7f3e5fd985cd";

export const db = getFirestore(app, databaseId);

// Sign in anonymously so that we are authenticated and bypass default closed rules if they allow authenticated users
const auth = getAuth(app);
signInAnonymously(auth).then(() => {
  console.log("Authenticated anonymously with Firebase");
}).catch((error) => {
  console.error("Error signing in anonymously:", error);
});

