const input = document.getElementById("password");

input.addEventListener("input", async () => {
    const password = input.value;

    if (!password) {
        document.getElementById("strength-bar").style.width = "0%";
        document.getElementById("strength-text").innerText = "";
        document.getElementById("feedback").innerText = "";
        document.getElementById("breach").innerText = "";
        return;
    }

    const res = await fetch("http://localhost:5000/api/password/check", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ password })
    });

    const data = await res.json();

    // 🎯 Strength Text
    document.getElementById("strength-text").innerText =
        "Strength: " + data.strength.strength;

    // 🎯 Feedback
    document.getElementById("feedback").innerText =
        data.strength.feedback.join(", ");

    // 🎨 Strength Bar Logic
    const bar = document.getElementById("strength-bar");
    const score = data.strength.score;

    const width = (score / 5) * 100;
    bar.style.width = width + "%";

    if (score <= 2) {
        bar.style.background = "red";
    } else if (score === 3) {
        bar.style.background = "orange";
    } else {
        bar.style.background = "limegreen";
    }

    // 🚨 Breach Warning
    const breach = document.getElementById("breach");

    if (data.breached) {
        breach.innerText = `⚠️ Found in ${data.breachCount} breaches!`;
        breach.style.color = "red";
    } else {
        breach.innerText = "✅ Safe password";
        breach.style.color = "limegreen";
    }
});
