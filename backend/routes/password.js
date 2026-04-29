const express = require("express");
const axios = require("axios");
const crypto = require("crypto");
const checkStrength = require("../utils/strength");

const router = express.Router();

// Function to convert password → SHA-1 hash
function sha1(password) {
    return crypto
        .createHash("sha1")
        .update(password)
        .digest("hex")
        .toUpperCase();
}

// POST route to check password
router.post("/check", async (req, res) => {
    const { password } = req.body;

    // If no password provided
    if (!password) {
        return res.status(400).json({ error: "Password is required" });
    }

    // 1. Strength Check
    const strengthData = checkStrength(password);

    // 2. Breach Check using Have I Been Pwned (k-anonymity)
    const hash = sha1(password);
    const prefix = hash.substring(0, 5);
    const suffix = hash.substring(5);

    try {
        const response = await axios.get(
            `https://api.pwnedpasswords.com/range/${prefix}`
        );

        const hashes = response.data.split("\n");

        let breached = false;
        let breachCount = 0;

        hashes.forEach(line => {
            const [hashSuffix, count] = line.split(":");

            if (hashSuffix === suffix) {
                breached = true;
                breachCount = parseInt(count);
            }
        });

        // Final response
        res.json({
            strength: strengthData,
            breached,
            breachCount
        });

    } catch (error) {
        console.error(error.message);
        res.status(500).json({ error: "Error checking password breach" });
    }
});

module.exports = router;