const searchInput =
    document.getElementById("search");

const allCards = Array.from(
    document.querySelectorAll(".game-card")
);

searchInput?.addEventListener(
    "input",
    function () {
        let cards =
            getFilteredCards();

        cards = sortCards(cards);

        if (
            sortSelect.value.startsWith("rating")
        ) {
            renderByRating(cards);
        }
        else if (
            sortSelect.value.startsWith("release")
        ) {
            renderByReleaseYear(cards);
        }
        else if (
            sortSelect.value.startsWith("complete")
        ) {
            renderByCompleted(cards);
        }
        else {
            renderByName(cards);
        }
    });

const sortSelect = document.getElementById("sort");

sortSelect?.addEventListener(
    "change",
    function () {
        let cards =
            getFilteredCards();

        cards = sortCards(cards);

        if (this.value.startsWith("release")) {
            renderByReleaseYear(cards);
        }
        else if (this.value.startsWith("complete")) {
            renderByCompleted(cards);
        }
        else if (this.value.startsWith("rating")) {
            renderByRating(cards);
        }
        else {
            renderByName(cards);
        }
    }
);

function getFilteredCards() {
    const search =
        searchInput.value.toLowerCase();

    return allCards.filter(card =>
        card.dataset.name.includes(search));
}

function renderByName(cards) {
    const grid =
        document.getElementById("games");

    grid.innerHTML = "";

    cards.forEach(card =>
        grid.appendChild(card));
}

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

function renderByRating(cards) {
    const grid =
        document.getElementById("games");

    grid.innerHTML = "";

    let currentRating = null;

    cards.forEach(card => {
        const rating = Math.floor(Number(card.dataset.rating))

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

function renderByReleaseYear(cards) {
    const grid =
        document.getElementById("games");

    grid.innerHTML = "";

    let currentYear = null;

    cards.forEach(card => {
        const year =
            card.dataset.release.substring(0, 4);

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

function renderByCompleted(cards) {
    const grid =
        document.getElementById("games");

    grid.innerHTML = "";

    let currentYear = null;

    cards.forEach(card => {
        const year =
            card.dataset.complete.substring(0, 4);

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

sortSelect.value = "rating-desc";

sortSelect.dispatchEvent(
    new Event("change")
);