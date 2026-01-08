import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyCdUeTumqi5YZ4kDHemczw7_-3VBwn5jNs",
  authDomain: "my-firebase-project-4bae4.firebaseapp.com",
  projectId: "my-firebase-project-4bae4",
  storageBucket: "my-firebase-project-4bae4.firebasestorage.app",
  messagingSenderId: "83180402146",
  appId: "1:83180402146:web:fd3085457233a88cd775bb",
  measurementId: "G-SMTV82NJ9H"
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export default app;