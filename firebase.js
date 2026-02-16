// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

 const firebaseConfig = {
    apiKey: "AIzaSyBT-U6PdVfWTGfyrjLXy1eR5fpKFbdTLj0",
    authDomain: "gates-college-portal.firebaseapp.com",
    projectId: "gates-college-portal",
    storageBucket: "gates-college-portal.firebasestorage.app",
    messagingSenderId: "109100912300",
    appId: "1:109100912300:web:52a929b6733c918fa45909",
    measurementId: "G-0DEJLC1THZ"
  };

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);