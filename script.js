// Restore Remember Me Email
window.onload = () => {
    const saved = localStorage.getItem("rememberEmail");
    if (saved) {
        const emailInput = document.getElementById("loginEmail");
        const remember = document.getElementById("rememberMe");

        if (emailInput && remember) {
            emailInput.value = saved;
            remember.checked = true;
        }
    }
};

// Toggle Password Visibility
function togglePassword() {
    const pass = document.getElementById("loginPassword") || document.getElementById("signupPassword");
    pass.type = pass.type === "password" ? "text" : "password";
}

// DARK MODE TOGGLE
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
    const circle = document.getElementById("switchCircle");

    if (circle) {
        circle.innerText = document.body.classList.contains("dark-mode") ? "🌙" : "🌞";
    }
}

// SHAKE ANIMATION
function shakeCard(card) {
    card.classList.add("shake");
    setTimeout(() => card.classList.remove("shake"), 400);
}

// BUTTON LOADING (Login Button)
function startLoading() {
    const btn = document.getElementById("loginBtn");

    if (!btn) return;

    btn.classList.add("loading");
    btn.innerHTML = `<div class="spinner"></div>`;
}

function stopLoading() {
    const btn = document.getElementById("loginBtn");

    if (!btn) return;

    btn.classList.remove("loading");
    btn.innerHTML = `<span id="btnText">Login</span>`;
}
function studentLogin(){
        window.location.href = "student-dashboard.html";
    }
// ---------------------------
// SIGN UP FUNCTION
// ---------------------------
function signup() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value.trim();
    const error = document.getElementById("signupError");

    if (!name || !email || !password) {
        error.innerText = "Please fill all fields!";
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Check if already exists
    if (users.some(u => u.email === email)) {
        error.innerText = "This email is already registered!";
        return;
    }

    // Save new user
    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));

    error.style.color = "#a8ffbf";
    error.innerText = "Account created! Redirecting...";

    setTimeout(() => {
        window.location.href = "student-login.html";
    }, 1200);
}

// ---------------------------
// LOGIN FUNCTION
// ---------------------------
function login() {
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();
    const error = document.getElementById("loginError");
    const card = document.querySelector(".login-card");

    if (!email || !password) {
        error.innerText = "Please fill all fields!";
        shakeCard(card);
        return;
    }

    startLoading();

    setTimeout(() => {
        let users = JSON.parse(localStorage.getItem("users")) || [];
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            // Save Remember Me
            if (document.getElementById("rememberMe").checked) {
                localStorage.setItem("rememberEmail", email);
            }

            localStorage.setItem("studentLoggedIn", "true");
            localStorage.setItem("loggedUserName", user.name);

            error.style.color = "#a8ffbf";
            error.innerText = "Login successful!";

            setTimeout(() => {
                window.location.href = "student-login.html";
            }, 800);

        } else {
            error.style.color = "#ff6b6b";
            error.innerText = "Incorrect email or password!";
            shakeCard(card);
            stopLoading();
        }

    }, 900);
}

// ---------------------------
// FORGOT PASSWORD
// ---------------------------
function forgotPassword() {
    const email = prompt("Enter your registered email:");

    if (!email) return;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(u => u.email === email);

    if (!user) {
        alert("No account found!");
        return;
    }

    alert("Your password is: " + user.password);
}
// faculty login
function loginFaculty() {
    const email = document.getElementById("facultyEmail").value.trim();
    const password = document.getElementById("facultyPassword").value.trim();
    const error = document.getElementById("facultyError");

    error.innerText = "";

    if (email === "" || password === "") {
        error.innerText = "Please enter both email and password.";
        return;
    }

    const validEmail = "faculty@gates.edu";
    const validPassword = "faculty123";

    if (email === validEmail && password === validPassword) {
        localStorage.setItem("facultyLoggedIn", "true");
        window.location.href = "faculty-dashboard.html";
    } else {
        error.innerText = "Invalid credentials.";
    }
}
