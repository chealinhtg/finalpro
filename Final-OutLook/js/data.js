// All five questions and their checkbox IDs
const questions = [
    ["urban", "rural"],
    ["historical", "modern"],
    ["sea", "mountain", "city"],
    ["low-budget", "medium-budget", "high-budget"],
    ["short-trip", "medium-trip", "long-trip"]
];

// Find matching destinations
function findDestinations() {

    const results = document.getElementById("recommendations");

    // Get the user's selected answers
    const selections = questions.map(group =>
        group.filter(id => document.getElementById(id).checked)
    );

    // Count answered questions
    const answered = selections.filter(
        group => group.length > 0
    ).length;

    // Clear previous results
    results.replaceChildren();

    // Check if the user selected anything
    if (answered === 0) {
        results.textContent =
            "Please select at least one preference first.";

        results.hidden = false;
        return;
    }

    // Compare user preferences with all destinations
    const matches = destinations.map(destination => {

        const categories = [
            destination.type,
            destination.atmosphere,
            destination.scenery,
            destination.budget,
            destination.duration
        ];

        // Calculate matching score
        const score = selections.reduce(
            (total, chosen, index) => {

                const matched = chosen.some(option =>
                    categories[index].includes(option)
                );

                return total + (matched ? 1 : 0);

            }, 0
        );

        return {
            destination,
            score
        };

    })

    // Only display matching destinations
    .filter(item => item.score > 0)

    // Highest matching score first
    .sort((a, b) => b.score - a.score);

    // Results heading
    const title = document.createElement("h2");
    title.textContent = "Recommended Destinations";
    results.appendChild(title);

    // Show number of answered questions
    const note = document.createElement("p");
    note.textContent =
        `Based on ${answered} answered questions.`;

    results.appendChild(note);

    // No matching destinations
    if (matches.length === 0) {

        const message = document.createElement("p");

        message.textContent =
            "No matching destinations found.";

        results.appendChild(message);
        results.hidden = false;
        return;
    }

    // Create destination grid
    const grid = document.createElement("div");
    grid.className = "recommendation-grid";

    // Create each destination card
    matches.forEach(({ destination, score }) => {

        const card = document.createElement("article");
        card.className = "recommendation-card";

        // Destination name
        const heading = document.createElement("h3");
        heading.textContent = destination.name;

        // Destination location
        const location = document.createElement("p");
        location.textContent = destination.location;

        // Destination description
        const description = document.createElement("p");
        description.textContent = destination.description;

        // Matching score
        const badge = document.createElement("strong");
        badge.textContent =
            `${score} of ${answered} preferences matched`;

        // VIEW DETAILS BUTTON
        const link = document.createElement("a");

        // Open this destination's private page
        link.href = destination.page;

        link.textContent = "View Details →";

        // Add everything to the card
        card.append(
            heading,
            location,
            description,
            badge,
            link
        );

        grid.appendChild(card);
    });

    // Display cards
    results.appendChild(grid);

    results.hidden = false;

    // Scroll to recommendations
    results.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// Mobile navigation menu
function toggleMenu() {

    const nav = document.getElementById("nav-links");
    const button = document.querySelector(".menu-btn");

    const expanded = nav.classList.toggle("show");

    button.setAttribute(
        "aria-expanded",
        String(expanded)
    );
}

// Run after HTML loads
document.addEventListener("DOMContentLoaded", () => {

    document.getElementById("find-destination")
        .addEventListener("click", findDestinations);

});