
import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyAYtw12kMpGy4WKSA79dqYLiuzbEdlkAGo",
  authDomain: "react-streamberry.firebaseapp.com",
  projectId: "react-streamberry",
  storageBucket: "react-streamberry.firebasestorage.app",
  messagingSenderId: "333703268894",
  appId: "1:333703268894:web:bf8a570edef5294c6b3c0f",
  measurementId: "G-WSE6E07TFG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const firebaseAuth = getAuth(app)