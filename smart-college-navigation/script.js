let lastSteps = [];

// ================= MAP LINKS =================
const mapLinks = {
    "admin office": "https://www.google.com/maps?q=12.840751,80.1539342&output=embed",
    "gazebo": "https://www.google.com/maps?q=12.8415,80.1545&output=embed",
    "library": "https://www.google.com/maps?q=12.8420,80.1550&output=embed",
    "ece lab": "https://www.google.com/maps?q=12.8428395,80.1564399&output=embed",
    "cse lab": "https://www.google.com/maps?q=12.8437812,80.1534121&output=embed",
    "auditorium": "https://www.google.com/maps?q=12.8419,80.1549&output=embed",
    "sports complex": "https://www.google.com/maps?q=12.8422,80.1558&output=embed",
    "medical center": "https://www.google.com/maps?q=12.8412,80.1538&output=embed"
};

// ================= DISTANCE =================
const info = {
    "admin office": { distance: "120m", time: "2 mins" },
    "gazebo": { distance: "200m", time: "3 mins" },
    "library": { distance: "250m", time: "4 mins" },
    "ece lab": { distance: "300m", time: "5 mins" },
    "cse lab": { distance: "350m", time: "6 mins" },
    "auditorium": { distance: "400m", time: "7 mins" },
    "sports complex": { distance: "500m", time: "8 mins" },
    "medical center": { distance: "150m", time: "3 mins" }
};

// ================= DIRECTIONS =================
const routeMap = {
    "admin office": [
        "Exit from {start} and walk towards the main campus road",
        "Turn right near the security office",
        "Admin office is in the Administrative block"
    ],
    "gazebo": [
        "Exit from {start} and walk towards Block A",
        "Pass the seating area",
        "Gazebo is located on the left side"
    ],
    "library": [
        "Exit from {start} and move towards Block D",
        "Walk straight inside the building",
        "Library is at the end of the corridor"
    ],
    "ece lab": [
        "Exit from {start} and go to Academic Block 2",
        "Take stairs to first floor",
        "ECE lab is near staircase"
    ],
    "cse lab": [
        "Exit from {start} and go to Academic Block 1",
        "Take stairs to second floor",
        "CSE lab is at the end"
    ],
    "auditorium": [
        "Exit from {start} and walk to central area",
        "Continue straight past pathway",
        "Auditorium is in front"
    ],
    "sports complex": [
        "Exit from {start} and walk towards playground",
        "Follow path along open ground",
        "Sports complex is beside entrance"
    ],
    "medical center": [
        "Exit from {start} and go towards entrance road",
        "Turn left near parking",
        "Medical center is on the right"
    ]
};

// ================= FUNCTIONS =================
function generateDirections(start, dest) {
    return routeMap[dest].map(step => step.replace("{start}", start));
}

function searchLocation() {
    const start = document.getElementById("startPoint").value;
    const dest = document.getElementById("destination").value;
    const text = document.getElementById("mapText");
    const mapFrame = document.getElementById("mapFrame");

    if (!start || !dest) {
        text.innerHTML = "⚠️ Select both fields";
        return;
    }

    mapFrame.src = mapLinks[dest];

    const steps = generateDirections(start, dest);
    lastSteps = steps;

    let output = `<h3>Route Info</h3>
    <p><b>From:</b> ${start}</p>
    <p><b>To:</b> ${dest}</p>
    <p><b>Distance:</b> ${info[dest].distance}</p>
    <p><b>Time:</b> ${info[dest].time}</p>
    <ol>`;

    steps.forEach(s => output += `<li>${s}</li>`);
    output += "</ol>";

    text.innerHTML = output;

    speak(steps.join(". "));
}

// VOICE
function speak(text) {
    speechSynthesis.cancel();
    const msg = new SpeechSynthesisUtterance(text);
    msg.rate = 1.1;
    speechSynthesis.speak(msg);
}

function playVoice() {
    speak(lastSteps.join(". "));
}

// UI FUNCTIONS
function toggleTheme() {
    document.body.classList.toggle("dark");
}

function useLocation() {
    document.getElementById("startPoint").value = "Main Gate";
    alert("Location set");
}

function resetApp() {
    location.reload();
}

// FEEDBACK
function openFeedback() {
    const modal = document.getElementById("feedbackModal");
    modal.style.display = "block";
}

function closeFeedback() {
    const modal = document.getElementById("feedbackModal");
    modal.style.display = "none";
}
function submitFeedback() {
    const text = document.getElementById("feedbackText").value.trim();

    if (text === "") {
        alert("Please enter feedback before submitting.");
        return;
    }

    // Close modal
    closeFeedback();

    // Show success popup
    const popup = document.getElementById("successPopup");
    popup.style.display = "block";

    // Hide after 2 seconds
    setTimeout(() => {
        popup.style.display = "none";
    }, 2000);

    // Clear text
    document.getElementById("feedbackText").value = "";
}