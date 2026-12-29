// =============================================
// DOM Elements
// =============================================

const searchInput =
    document.getElementById("search");

const sortSelect =
    document.getElementById("sort");

const grid =
    document.getElementById("games");

const allCards = Array.from(
    document.querySelectorAll(".game-card")
);

// =============================================
// Filtering
// =============================================

/**
 * Returns cards whose names match the current search text.
 *
 * @returns {HTMLElement[]} The matching game cards.
 */
function getFilteredCards() {
    const search =
        searchInput.value.toLowerCase();

    return allCards.filter(card =>
        card.dataset.name.includes(search));
}

// =============================================
// Sorting
// =============================================

/**
 * Sorts a collection of game cards using the selected sort option.
 *
 * @param {HTMLElement[]} cards - The cards to sort.
 * @returns {HTMLElement[]} The sorted cards.
 */
function sortCards(cards) {
    switch (sortSelect.value) {
        case "rating-desc":
            cards.sort((a, b) => {
                const ratingDifference =
                    Number(b.dataset.rating) -
                    Number(a.dataset.rating);

                if (ratingDifference !== 0) {
                    return ratingDifference;
                }

                return a.dataset.name.localeCompare(
                    b.dataset.name);
            });
            break;

        case "rating-asc":
            cards.sort((a, b) =>
                Number(a.dataset.rating) -
                Number(b.dataset.rating));
            break;

        case "release-desc":
            cards.sort((a, b) => {
                const dateA =
                    Date.parse(a.dataset.release);

                const dateB =
                    Date.parse(b.dataset.release);

                if (isNaN(dateA)) return 1;
                if (isNaN(dateB)) return -1;

                return dateB - dateA;
            });
            break;

        case "release-asc":
            cards.sort((a, b) => {
                const dateA =
                    Date.parse(a.dataset.release);

                const dateB =
                    Date.parse(b.dataset.release);

                if (isNaN(dateA)) return 1;
                if (isNaN(dateB)) return -1;

                return dateA - dateB;
            });
            break;

        case "complete-desc":
            cards.sort((a, b) => {
                const dateA =
                    Date.parse(a.dataset.complete);

                const dateB =
                    Date.parse(b.dataset.complete);

                if (isNaN(dateA)) return 1;
                if (isNaN(dateB)) return -1;

                return dateB - dateA;
            });
            break;

        case "complete-asc":
            cards.sort((a, b) => {
                const dateA =
                    Date.parse(a.dataset.complete);

                const dateB =
                    Date.parse(b.dataset.complete);

                if (isNaN(dateA)) return 1;
                if (isNaN(dateB)) return -1;

                return dateA - dateB;
            });
            break;

        case "name-asc":
            cards.sort((a, b) =>
                a.dataset.name.localeCompare(
                    b.dataset.name));
            break;

        case "name-desc":
            cards.sort((a, b) =>
                b.dataset.name.localeCompare(
                    a.dataset.name));
            break;
    }

    return cards;
}

// =============================================
// Rendering
// =============================================

/**
 * Renders cards without adding section headers.
 *
 * @param {HTMLElement[]} cards - The cards to render.
 */
function renderByName(cards) {
    grid.innerHTML = "";

    cards.forEach(card =>
        grid.appendChild(card));
}

/**
 * Renders cards beneath rating category headers.
 *
 * @param {HTMLElement[]} cards - The cards to render.
 */
function renderByRating(cards) {
    grid.innerHTML = "";

    let currentRating = null;

    cards.forEach(card => {
        const rating =
            Math.floor(Number(card.dataset.rating));

        if (rating !== currentRating) {
            currentRating = rating;

            const header =
                document.createElement("h2");

            header.className =
                "group-header";

            switch (currentRating) {
                case 11:
                    header.textContent = "The Greatest of All Time 11/10";
                    break;
                case 10:
                    header.textContent = "Masterpiece 10/10";
                    break;
                case 9:
                    header.textContent = "Top of Their Game 9/10";
                    break;
                case 8:
                    header.textContent = "Exceptionally Good 8/10";
                    break;
                case 7:
                    header.textContent = "Still Very Fun 7/10";
                    break;
                case 6:
                    header.textContent = "Decent 6/10";
                    break;
                case 5:
                    header.textContent = "Meh 5/10";
                    break;
                case 4:
                    header.textContent = "Something is Very Wrong 4/10";
                    break;
                case 3:
                    header.textContent = "Unacceptable 3/10";
                    break;
                case 2:
                    header.textContent = "Waste of My Time 2/10";
                    break;
                case 0:
                    header.textContent = "Hall of Shame 0/10";
                    break;
                default:
                    header.textContent = currentRating;
            }

            grid.appendChild(header);
        }

        grid.appendChild(card);
    });
}

/**
 * Renders cards beneath their release year headers.
 *
 * @param {HTMLElement[]} cards - The cards to render.
 */
function renderByReleaseYear(cards) {
    renderByYear(cards, "release");
}

/**
 * Renders cards beneath their completion year headers.
 *
 * @param {HTMLElement[]} cards - The cards to render.
 */
function renderByCompleted(cards) {
    renderByYear(cards, "complete");
}

/**
 * Renders cards beneath a year header derived from a card data attribute.
 *
 * @param {HTMLElement[]} cards - The cards to render.
 * @param {"release" | "complete"} dateAttribute - The card date attribute to group by.
 */
function renderByYear(cards, dateAttribute) {
    grid.innerHTML = "";

    let currentYear = null;

    cards.forEach(card => {
        const year =
            card.dataset[dateAttribute].substring(0, 4);

        if (year !== currentYear) {
            currentYear = year;

            const header =
                document.createElement("h2");

            header.className =
                "group-header";

            header.textContent =
                currentYear;

            grid.appendChild(header);
        }

        grid.appendChild(card);
    });
}

// =============================================
// Filtering and Rendering
// =============================================

/**
 * Applies the active search and sort options, then renders the results.
 */
function applySearchAndSort() {
    const cards =
        sortCards(getFilteredCards());

    if (sortSelect.value.startsWith("rating")) {
        renderByRating(cards);
    }
    else if (sortSelect.value.startsWith("release")) {
        renderByReleaseYear(cards);
    }
    else if (sortSelect.value.startsWith("complete")) {
        renderByCompleted(cards);
    }
    else {
        renderByName(cards);
    }
}

// =============================================
// Event Handlers
// =============================================

/**
 * Updates the rendered game cards when the search text changes.
 */
function handleSearchInput() {
    applySearchAndSort();
}

/**
 * Updates the rendered game cards when the sort option changes.
 */
function handleSortChange() {
    applySearchAndSort();
}

// =============================================
// Initialization
// =============================================

searchInput?.addEventListener(
    "input",
    handleSearchInput
);

sortSelect?.addEventListener(
    "change",
    handleSortChange
);

sortSelect.value = "rating-desc";

sortSelect.dispatchEvent(
    new Event("change")
);