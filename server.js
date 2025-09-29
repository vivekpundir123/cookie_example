
const express = require("express");
const cookieParser = require("cookie-parser");
const app = express();

// Middleware to parse cookies
app.use(cookieParser());

// Route to set the cookie
app.get("/setCookie", (req, res) => {
    res.cookie("username", "vivektech");
    res.send("Cookie set successfully!");
});

// Route to retrieve the cookie
app.get("/getCookie", (req, res) => {
    const username = req.cookies.username;
    res.send(`Username: ${username}`);
});

// Route to delete the cookie
app.get("/clearCookie", (req, res) => {
    res.clearCookie("username");
    res.send("Cookie deleted successfully!");
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});
