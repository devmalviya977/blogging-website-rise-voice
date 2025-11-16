// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup,sendPasswordResetEmail , createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
// import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const api = process.env.REACT_APP_API_URL;
console.log(api);

const firebaseConfig = {
  apiKey: "AIzaSyBYU9mb0buJG1ZsPOGbWomxFkqtGVlIyWQ",
  authDomain: "the-voice-of-common-man.firebaseapp.com",
  projectId: "the-voice-of-common-man",
  storageBucket: "the-voice-of-common-man.firebasestorage.app",
  messagingSenderId: "107441860715",
  appId: "1:107441860715:web:604abba907cb600917c12e",
  measurementId: "G-5PNTY8LMNW",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth();
const provider = new GoogleAuthProvider();
const analytics = getAnalytics(app);

// const db = firebaseApp.firestore()


// export necessary Firebase modules
export { auth, provider,signInWithPopup,sendPasswordResetEmail, createUserWithEmailAndPassword, signInWithEmailAndPassword, analytics };

 