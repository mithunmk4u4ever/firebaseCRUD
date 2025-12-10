// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAbsGqyE5QQxxL2oWRXe9-GSqb4AzoU1xM",
  authDomain: "crud-a00a1.firebaseapp.com",
  projectId: "crud-a00a1",
  storageBucket: "crud-a00a1.firebasestorage.app",
  messagingSenderId: "771681087708",
  appId: "1:771681087708:web:e84515c24e6133144e4419",
  measurementId: "G-CXW28CW8HE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app);