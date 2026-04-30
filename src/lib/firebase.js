import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "auth-app-6ba76.firebaseapp.com",
  projectId: "auth-app-6ba76",
  storageBucket: "auth-app-6ba76.firebasestorage.app",
  messagingSenderId: "333602620779",
  appId: "1:333602620779:web:2afee2490c53162cccb82e",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
