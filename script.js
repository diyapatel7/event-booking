// --- Search Redirect from Home to Events ---
document.addEventListener("DOMContentLoaded", () => {
  const homeSearchBtn = document.getElementById("homeSearchBtn");
  const homeSearchInput = document.getElementById("homeSearchInput");

  if (homeSearchBtn && homeSearchInput) {
    homeSearchBtn.addEventListener("click", () => {
      const query = homeSearchInput.value.trim();
      if (query) {
        window.location.href = `events.html?search=${encodeURIComponent(query)}`;
      } else {
        window.location.href = "events.html";
      }
    });
  }

  // --- Events Page Search Filter ---
  const eventSearchInput = document.getElementById("eventSearchInput");
  const eventSearchBtn = document.getElementById("eventSearchBtn");
  const eventList = document.getElementById("eventList");

  if (eventSearchInput && eventList) {
    const filterEvents = () => {
      const filter = eventSearchInput.value.toLowerCase();
      const cards = eventList.querySelectorAll(".event-card");
      cards.forEach(card => {
        const text = card.innerText.toLowerCase();
        card.style.display = text.includes(filter) ? "block" : "none";
      });
    };

    eventSearchBtn.addEventListener("click", filterEvents);
    eventSearchInput.addEventListener("keyup", filterEvents);

    // --- Check if redirected with ?search= ---
    const params = new URLSearchParams(window.location.search);
    const searchQuery = params.get("search");
    if (searchQuery) {
      eventSearchInput.value = searchQuery;
      filterEvents();
    }
  }
});
