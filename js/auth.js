
// NEXORA Authentication System

function showForm(type) {
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");

    const loginTab = document.getElementById("loginTab");
    const registerTab = document.getElementById("registerTab");

    const title = document.getElementById("authTitle");
    const subtitle = document.getElementById("authSubtitle");
    const message = document.getElementById("authMessage");

    message.textContent = "";

    if (type === "login") {
        loginForm.classList.add("active");
        registerForm.classList.remove("active");

        loginTab.classList.add("active");
        registerTab.classList.remove("active");

        title.textContent = "Welcome Back";
        subtitle.textContent = "Login to explore your career opportunities.";
    } else {
        registerForm.classList.add("active");
        loginForm.classList.remove("active");

        registerTab.classList.add("active");
        loginTab.classList.remove("active");

        title.textContent = "Create Account";
        subtitle.textContent = "Join NEXORA and discover new opportunities.";
    }
}

// Register User
document.getElementById("registerForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim().toLowerCase();
    const password = document.getElementById("registerPassword").value;

    const message = document.getElementById("authMessage");

    if (name.length < 2) {
        message.style.color = "#dc3545";
        message.textContent = "Please enter a valid name.";
        return;
    }

    if (password.length < 6) {
        message.style.color = "#dc3545";
        message.textContent = "Password must contain at least 6 characters.";
        return;
    }

    let users = JSON.parse(localStorage.getItem("nexoraUsers")) || [];

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        message.style.color = "#dc3545";
        message.textContent = "This email is already registered.";
        return;
    }

    const newUser = {
        name: name,
        email: email,
        password: password
    };

    users.push(newUser);

    localStorage.setItem("nexoraUsers", JSON.stringify(users));

    message.style.color = "#198754";
    message.textContent = "Account created successfully! Please login.";

    document.getElementById("registerForm").reset();

    setTimeout(() => {
        showForm("login");
        document.getElementById("loginEmail").value = email;
    }, 1200);
});

// Login User
document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    const message = document.getElementById("authMessage");

    const users = JSON.parse(localStorage.getItem("nexoraUsers")) || [];

    const user = users.find(item =>
        item.email === email && item.password === password
    );

    if (!user) {
        message.style.color = "#dc3545";
        message.textContent = "Invalid email or password.";
        return;
    }

    localStorage.setItem("nexoraCurrentUser", JSON.stringify({
        name: user.name,
        email: user.email
    }));

    message.style.color = "#198754";
    message.textContent = "Login successful! Redirecting...";

    setTimeout(() => {
        window.location.href = "dashboard.html";
    }, 1000);
});
