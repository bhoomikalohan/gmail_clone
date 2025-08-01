// Import the functions you need from the SDKs you need
import firebase from 'firebase'
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDYnX4I4MPblVRVhzS0drt5iuhgCVZGbdU",
  authDomain: "clone-f18f3.firebaseapp.com",
  projectId: "clone-f18f3",
  storageBucket: "clone-f18f3.firebasestorage.app",
  messagingSenderId: "949322133481",
  appId: "1:949322133481:web:3061599c55b934e4db6578",
  measurementId: "G-YM0L2Q795S"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db=firebase.firestore();
const auth = firebase.auth();