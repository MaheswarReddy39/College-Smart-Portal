import { db } from "./firebase.js";
import { doc, getDoc } from
  "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const roll = "23F21A3221";

const docRef = doc(db, "students", roll);

getDoc(docRef).then((docSnap) => {
  if (docSnap.exists()) {
    const d = docSnap.data();

    document.getElementById("name").innerText = d.name;
    document.getElementById("roll").innerText = d.roll;
    document.getElementById("email").innerText = d.email;
    document.getElementById("phone").innerText = d.phone;
    document.getElementById("year").innerText = d.year;
    document.getElementById("semister").innerText = d.semester;
    document.getElementById("cgpa").innerText = d.cgpa;
    document.getElementById("branch").innerText = d.branch;
    document.getElementById("status").innerText = d.status;
  } else {
    alert("Profile not found");
  }
});