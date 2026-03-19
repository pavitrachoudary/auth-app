const express = require("express");
const path = require("path");

const app = express();
app.use(express.json());

const users = [];

// Token generator
function generateToken() {
    return Math.random().toString();
}

// Auth middleware
function auth(req, res, next) {
    const token = req.headers.authorization;

    const user = users.find(u => u.token === token);

    if (!user) {
        return res.status(401).json({ message: "Unauthorized" });
    }

    req.user = user;
    next();
}

// Serve frontend
app.use(express.static(path.join(__dirname, "public")));

// Signup
app.post("/signup", (req, res) => {
    const { username, password } = req.body;

    users.push({ username, password, token: null });

    res.json({ message: "Signup successful" });
});

// Signin
app.post("/signin", (req, res) => {
    const { username, password } = req.body;

    const user = users.find(
        u => u.username === username && u.password === password
    );

    if (!user) {
        return res.status(403).json({ message: "Invalid credentials" });
    }

    const token = generateToken();
    user.token = token;

    res.json({ token });
});

// Get user (protected)
app.get("/me", auth, (req, res) => {
    res.json({ username: req.user.username });
});

// Logout
app.post("/logout", auth, (req, res) => {
    req.user.token = null;
    res.json({ message: "Logged out" });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});