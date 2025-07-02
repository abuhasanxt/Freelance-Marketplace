// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCPAbqdkUKb_6hs58iCrjq5WzUlxPY4wTY",
  authDomain: "assingment-10-79094.firebaseapp.com",
  projectId: "assingment-10-79094",
  storageBucket: "assingment-10-79094.firebasestorage.app",
  messagingSenderId: "840294785344",
  appId: "1:840294785344:web:d7b7cc412618afe953daa5",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);