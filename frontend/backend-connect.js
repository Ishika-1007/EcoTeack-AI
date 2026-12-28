const API_URL = "https://YOUR-BACKEND-URL.onrender.com";

document.getElementById("wasteForm").addEventListener("submit", async function(event) {
    event.preventDefault();

    const report = {
        name: document.getElementById("name").value,
        location: document.getElementById("location").value,
        category: document.getElementById("category").value,
        description: document.getElementById("description").value
    };

    try {
        const response = await fetch(API_URL + "/reports", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(report)
        });

        const result = await response.json();

        document.getElementById("message").innerText = result.message;
        document.getElementById("wasteForm").reset();

    } catch (error) {
        document.getElementById("message").innerText =
            "Backend connection failed. Please try again.";
    }
});
