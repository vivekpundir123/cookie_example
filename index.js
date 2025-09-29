const express = require("express");
const session = require("express-session");
const app = express();

// Configure session middleware
app.use(session(
    
    {
    secret: "mysecret",      // secret key to sign the session ID
    resave: false,            // do not save session if unmodified
    saveUninitialized: true 
      // save new sessions
}
)

);

// Route to set session data
app.get("/setSession", (req, res) => {
    req.session.username = "vivektech";
    res.send("Session set successfully!");
});

// Route to get session data
app.get("/getSession", (req, res) => {
    const username = req.session.username;
    res.send("Username from session: " + username);
});

app.listen(5000, () => {
    console.log("Server running on port 6000");
});
