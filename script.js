const API_KEY = "DEMO KEY"; // Make sure your actual key is inside these quotes

fetch("https://api.nasa.gov/planetary/apod?api_key=" + API_KEY)
    .then(response => {
        if (!response.ok) {
            throw new Error("HTTP Status " + response.status);
        }
        return response.json();
    })
    .then(data => {
        console.log(data);
        const img = document.getElementById("apod-image");
        document.getElementById("apod-title").textContent = data.title;
        document.getElementById("apod-description").textContent = data.explanation;

        if (data.media_type === "image") {
            img.src = data.url;
        } else {
            img.style.display = "none";
            document.getElementById("apod-title").textContent += " (Today's APOD is a video: " + data.url + ")";
        }
    })
    .catch(error => {
        console.error(error);
        document.getElementById("apod-title").textContent = "Error: " + error.message;
    });
    async function searchNASAArchive(query) {
    const resultsContainer = document.getElementById("space-results");
    resultsContainer.innerHTML = "<p>Scanning NASA archives...</p>";

    try {
        // Free NASA Image Library endpoint (no API key needed, images only)
        const response = await fetch(`https://images-api.nasa.gov/search?q=${encodeURIComponent(query)}&media_type=image`);
        const data = await response.json();

        const items = data.collection.items.slice(0, 6); // Grab the top 6 space discoveries
        resultsContainer.innerHTML = "";

        items.forEach(item => {
            const info = item.data[0];
            const imageUrl = item.links[0].href;

            // Create a card matching your existing .card styling
            const card = document.createElement("div");
            card.className = "card";
            card.innerHTML = `
                <img src="${imageUrl}" alt="${info.title}" style="width: 100%; border-radius: 15px; margin-bottom: 15px;">
                <h2>${info.title}</h2>
                <p>${info.description ? info.description.slice(0, 160) + "..." : "NASA Mission Observation"}</p>
            `;
            resultsContainer.appendChild(card);
        });

    } catch (error) {
        resultsContainer.innerHTML = "<p>Could not connect to NASA Image Archive.</p>";
        console.error(error);
    }
}

// Run a default search when the page loads so cards appear immediately
searchNASAArchive("James Webb nebula");

// Run a new search when the user clicks your Search button
document.getElementById("search-btn").addEventListener("click", () => {
    const userQuery = document.getElementById("space-search").value.trim();
    if (userQuery) {
        searchNASAArchive(userQuery);
    }
});