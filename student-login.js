import { auth } from "./firebase.js";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

window.login = function () {
  const roll = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();
  const error = document.getElementById("loginError");

  if (!roll || !password) {
    error.innerText = "Enter Roll Number & Password";
    return;
  }

  const email = roll + "@devdynasty.edu.in";

  // Try login
  signInWithEmailAndPassword(auth, email, password)
    .then(() => {
      localStorage.setItem("studentRoll", roll);
      window.location.href = "student-dashboard.html";
    })
    .catch(err => {
      // If account doesn't exist → create it
      if (err.code === "auth/user-not-found") {
        createUserWithEmailAndPassword(auth, email, password)
          .then(() => {
            localStorage.setItem("studentRoll", roll);
            window.location.href = "student-dashboard.html";
          })
          .catch(e => {
            error.innerText = e.message;
          });
      } else {
        error.innerText = err.message;
      }
    });
};