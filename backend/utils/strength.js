function checkStrength(password) {
    let score = 0;
    let feedback = [];

    // Length check
    if (password.length >= 8) {
        score++;
    } else {
        feedback.push("Use at least 8 characters");
    }

    // Uppercase check
    if (/[A-Z]/.test(password)) {
        score++;
    } else {
        feedback.push("Add at least one uppercase letter");
    }

    // Lowercase check
    if (/[a-z]/.test(password)) {
        score++;
    } else {
        feedback.push("Add at least one lowercase letter");
    }

    // Number check
    if (/[0-9]/.test(password)) {
        score++;
    } else {
        feedback.push("Include at least one number");
    }

    // Special character check
    if (/[@$!%*?&]/.test(password)) {
        score++;
    } else {
        feedback.push("Add at least one special character (@$!%*?&)");
    }

    // Strength levels
    let strength = "";
    if (score <= 2) strength = "Weak";
    else if (score === 3) strength = "Medium";
    else if (score === 4) strength = "Strong";
    else strength = "Very Strong";

    return {
        score,
        strength,
        feedback
    };
}

module.exports = checkStrength;