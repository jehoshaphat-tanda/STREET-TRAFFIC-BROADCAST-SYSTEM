const trafficForm = document.getElementById("trafficForm");
const trafficFeed = document.getElementById("trafficFeed");
const map = document.getElementById("map");

let selectedPosition = null;

/* Detect map click */
map.addEventListener("click", function (e) {
    const rect = map.getBoundingClientRect();

    selectedPosition = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
    };

    alert("Location selected on map ✔");
});

/* Load saved traffic */
document.addEventListener("DOMContentLoaded", loadTraffic);

/* Submit traffic update */
trafficForm.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!selectedPosition) {
        alert("Please select a location on the map");
        return;
    }

    const location = document.getElementById("location").value;
    const level = document.getElementById("level").value;
    const message = document.getElementById("message").value;

    const trafficData = {
        location,
        level,
        message,
        time: new Date().toLocaleString(),
        position: selectedPosition
    };

    saveTraffic(trafficData);
    displayTraffic(trafficData);
    placeMarker(trafficData);

    trafficForm.reset();
    selectedPosition = null;
});

/* Save to localStorage */
function saveTraffic(data) {
    let list = JSON.parse(localStorage.getItem("trafficUpdates")) || [];
    list.unshift(data);
    localStorage.setItem("trafficUpdates", JSON.stringify(list));
}

/* Load saved data */
function loadTraffic() {
    let list = JSON.parse(localStorage.getItem("trafficUpdates")) || [];
    list.forEach(data => {
        displayTraffic(data);
        placeMarker(data);
    });
}

/* Display traffic card */
function displayTraffic(data) {
    const card = document.createElement("div");
    card.className = "traffic-card";

    card.innerHTML = `
        <h3>${data.location}</h3>
        <p><strong>Level:</strong> ${data.level}</p>
        <p>${data.message}</p>
        <small>${data.time}</small>
    `;

    trafficFeed.appendChild(card);
}

/* Place marker on map */
function placeMarker(data) {
    const marker = document.createElement("div");
    marker.className = `marker ${data.level.toLowerCase()}`;
    marker.style.left = data.position.x + "px";
    marker.style.top = data.position.y + "px";

    map.appendChild(marker);
}
