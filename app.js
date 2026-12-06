 // Import Express
const express = require("express");

// Create application
const app = express();

// Define port
const PORT = process.env.PORT || 3000;

// Home page
app.get("/", (req, res) => {
    res.send("Welcome to AutoDeploy!");
});

// Health check
app.get("/health", (req, res) => {
    res.json({ status: "healthy" });
});

// Start server only when running app.js directly
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

// Export application for automated testing
module.exports = app;