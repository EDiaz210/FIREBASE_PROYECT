// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCNz7nXlx7LCT6-la3bLQxsetyEH6HJu4I",
  authDomain: "epn-proyectos-a8b04.firebaseapp.com",
  projectId: "epn-proyectos-a8b04",
  storageBucket: "epn-proyectos-a8b04.firebasestorage.app",
  messagingSenderId: "606710507831",
  appId: "1:606710507831:web:81821833eaa5bcd6ed12b2",
  measurementId: "G-GJHSHJRGEJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);