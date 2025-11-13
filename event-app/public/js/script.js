// JavaScript for Event Participants App

document.addEventListener('DOMContentLoaded', function() {
  const eventSelect = document.getElementById('event-select');
  const participantsTableContainer = document.getElementById('participants-table-container');
  const participantsTableBody = document.getElementById('participants-table-body');

  // Fetch events and populate the select dropdown
  fetch('/api/events')
    .then(response => response.json())
    .then(events => {
      events.forEach(event => {
        const option = document.createElement('option');
        option.value = event._id;
        option.textContent = event.name;
        eventSelect.appendChild(option);
      });
    })
    .catch(error => console.error('Error fetching events:', error));

  // Handle event selection change
  eventSelect.addEventListener('change', function() {
    const selectedEventId = this.value;
    if (selectedEventId) {
      // Fetch participants for the selected event
      fetch(`/api/events/${selectedEventId}/participants`)
        .then(response => response.json())
        .then(participants => {
          // Clear previous table content
          participantsTableBody.innerHTML = '';

          // Populate the table with participants
          participants.forEach(participant => {
            const row = document.createElement('tr');
            row.innerHTML = `
              <td>${participant.name}</td>
              <td>${participant.email}</td>
              <td>${participant.phone || 'N/A'}</td>
            `;
            participantsTableBody.appendChild(row);
          });

          // Show the table container
          participantsTableContainer.style.display = 'block';
        })
        .catch(error => console.error('Error fetching participants for event:', error));
    } else {
      // Hide the table if no event is selected
      participantsTableContainer.style.display = 'none';
    }
  });
});
