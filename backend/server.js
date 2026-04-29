const express = require("express");
const cors = require("cors");

const passwordRoutes = require("./routes/password");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/password", passwordRoutes);

// Test route
app.get("/", (req, res) => {
    res.send("Password Security API is running...");
});

// Start server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});