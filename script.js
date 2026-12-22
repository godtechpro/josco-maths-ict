// SEARCH ACADEMIC LEVELS
function searchResources() {

    const searchInput = document.getElementById("searchInput");
    const searchValue = searchInput.value.toLowerCase().trim();

    const levelCards = document.querySelectorAll(".level-card");
    const noResults = document.getElementById("noResults");

    let found = 0;

    levelCards.forEach(function(card) {

        const cardText = card.textContent.toLowerCase();

        if (cardText.includes(searchValue)) {
            card.style.display = "block";
            found++;
        } else {
            card.style.display = "none";
        }

    });

    noResults.style.display = found === 0 ? "block" : "none";
}


// CLEAR SEARCH
function clearSearch() {

    const searchInput = document.getElementById("searchInput");
    const levelCards = document.querySelectorAll(".level-card");
    const noResults = document.getElementById("noResults");

    searchInput.value = "";

    levelCards.forEach(function(card) {
        card.style.display = "block";
    });

    noResults.style.display = "none";
}


// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", function() {

        mainNav.classList.toggle("show");

        const isOpen = mainNav.classList.contains("show");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

}