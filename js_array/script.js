// Event Array with categories
let events = [
    { name: "Tech Conference", category: "Tech" },
    { name: "Music Festival", category: "Music" },
    { name: "Art Exhibition", category: "Art" },
    { name: "Coding Hackathon", category: "Tech" },
    { name: "Startup Meetup", category: "Tech" },
    { name: "Food Carnival", category: "Food" },
    { name: "Science Fair", category: "Tech" },
    { name: "Sports Championship", category: "Sports" }
];


// Display events on screen
function displayEvents(eventArray) {
    let list = document.getElementById("eventList");
    let noResult = document.getElementById("noResult");

    list.innerHTML = ""; // Clear old results

    if (eventArray.length === 0) {
        noResult.classList.remove("hidden");
        return;
    } else {
        noResult.classList.add("hidden");
    }

    eventArray.forEach(function(event) {
        let li = document.createElement("li");
        li.textContent = `${event.name}  (${event.category})`;
        list.appendChild(li);
    });
}


// Search + Category Filter combined
function searchEvent() {
    let keyword = document.getElementById("searchInput").value.toLowerCase();
    let selectedCategory = document.getElementById("categoryFilter").value;

    let filteredEvents = events.filter(function(event) {

        let matchesSearch = event.name.toLowerCase().includes(keyword);
        let matchesCategory = (selectedCategory === "all" || event.category === selectedCategory);

        return matchesSearch && matchesCategory;
    });

    displayEvents(filteredEvents);
}


// Initial display
displayEvents(events);
