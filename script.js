console.log("script.js loaded");

async function generateSummary() {
    console.log("Generate Summary clicked");

    const username = document.getElementById("username").value.trim();
    const resultDiv = document.getElementById("result");
    const loading = document.getElementById("loading");

    resultDiv.innerText = "";

    if (!username) {
        resultDiv.innerText = "Please enter a GitHub username.";
        return;
    }

    loading.style.display = "block";

    try {
        // 1️⃣ Fetch GitHub profile data
        const githubResponse = await fetch(`https://api.github.com/users/${username}`);

        if (!githubResponse.ok) {
            throw new Error("Invalid GitHub username");
        }

        const githubData = await githubResponse.json();
        console.log("GitHub data received:", githubData);

        // 2️⃣ Send data to backend
        console.log("Sending data to backend...");
        const backendResponse = await fetch("http://localhost:3000/generate-summary", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(githubData)
        });

        if (!backendResponse.ok) {
            throw new Error("Backend error");
        }

        const data = await backendResponse.json();
        console.log("AI summary received:", data);

        // 3️⃣ Display AI summary
        resultDiv.innerText = data.summary;

    } catch (error) {
        console.error(error);
        resultDiv.innerText = error.message || "Something went wrong.";
    } finally {
        loading.style.display = "none";
    }
}
