
const API_URL = "http://localhost:5000";

const eventForm = document.getElementById("eventForm");
const eventList = document.getElementById("eventList");
const participantList = document.getElementById("participantList");

// Display all events
async function displayEvents() {
    try {
        const response = await fetch(`${API_URL}/events`);
        const events = await response.json();

        eventList.innerHTML = "";

        events.forEach(event => {
            const card = document.createElement("div");
            card.className = "event-card";

            const title = document.createElement("h3");
            title.textContent = event.event_name;

            const date = document.createElement("p");
            date.textContent = "Date: " + event.event_date.split("T")[0];

            const location = document.createElement("p");
            location.textContent = "Location: " + event.location;

            const description = document.createElement("p");
            description.textContent = event.description;

            const button = document.createElement("button");
            button.textContent = "Register";

            button.addEventListener("click", () => {
                registerForEvent(event.id, event.event_name);
            });

            card.append(title, date, location, description, button);
            eventList.appendChild(card);
        });

    } catch (error) {
        console.error("Error loading events:", error);
    }
}

// Create new event
eventForm.addEventListener("submit", async function(e) {
    e.preventDefault();

    const eventData = {
        event_name: document.getElementById("eventName").value,
        event_date: document.getElementById("eventDate").value,
        location: document.getElementById("eventLocation").value,
        description: document.getElementById("eventDescription").value
    };

    try {
        const response = await fetch(`${API_URL}/events`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(eventData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Event creation failed");
        }

        alert("Event created successfully!");
        eventForm.reset();
        displayEvents();

    } catch (error) {
        alert(error.message);
    }
});

// Register participants
async function registerForEvent(eventId, eventName) {
    const name = prompt("Enter your name:");
    if (!name || !name.trim()) return;

    const email = prompt("Enter your email:");
    if (!email || !email.trim()) return;

    try {
        const response = await fetch(`${API_URL}/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                event_id: eventId,
                participant_name: name.trim(),
                email: email.trim()
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Registration failed");
        }

        alert("Successfully registered for " + eventName);

        loadParticipants();

    } catch (error) {
        alert(error.message);
    }
}

// Display registered participants
async function loadParticipants() {
    try {
        const response = await fetch(`${API_URL}/registrations`);
        const participants = await response.json();

        participantList.innerHTML = "";

        if (participants.length === 0) {
            participantList.textContent = "No participants registered yet.";
            return;
        }

        participants.forEach(person => {
            const card = document.createElement("div");
            card.className = "event-card";

            const name = document.createElement("h3");
            name.textContent = person.participant_name;

            const event = document.createElement("p");
            event.textContent = "Event: " + person.event_name;

            const email = document.createElement("p");
            email.textContent = "Email: " + person.email;

            card.append(name, event, email);
            participantList.appendChild(card);
        });

    } catch (error) {
        console.error("Error loading participants:", error);
    }
}

// Load data when page opens
displayEvents();
loadParticipants();
