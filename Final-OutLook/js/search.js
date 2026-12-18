const searchBox = document.querySelector(".search-box input");
const chips = document.querySelectorAll(".chip");
const cards = document.querySelectorAll(".grid .card");
const grid = document.querySelector(".grid");
const countText = document.querySelector(".count span");
const noResults = document.createElement("p");
noResults.className = "no-results";
noResults.textContent = "No destinations found. Try another name, province or category.";
noResults.style.display = "none";
grid.insertAdjacentElement("afterend", noResults);
let activeCategory = "all";
function cleanText(text) {
    return " " + text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}
function startsAWord(text, search) {
    return cleanText(text).includes(" " + search);
}
function updateCards() {
    const searchText = cleanText(searchBox.value).trim();
    let shown = 0;
    cards.forEach((card) => {
        const title = card.querySelector("h3").textContent;
        const place = card.querySelector(".place").textContent;
        const category = card.querySelector(".tag").textContent;
        const matchesSearch =
            searchText === "" ||
            startsAWord(title, searchText) ||
            startsAWord(place, searchText) ||
            startsAWord(category, searchText);
            const matchesCategory =
            activeCategory === "all" ||
            category.toLowerCase().trim() === activeCategory;
        if (matchesSearch && matchesCategory) {
            card.style.display = "";
            shown = shown + 1;
        } else {
            card.style.display = "none";
        }
    });
    if (shown === 1) {
        countText.textContent = "1 destination";
    } else {
        countText.textContent = shown + " destinations";
    }
    if (shown === 0) {
        noResults.style.display = "block";
    } else {
        noResults.style.display = "none";
    }
}
searchBox.addEventListener("input", updateCards);
chips.forEach((chip) => {
    chip.addEventListener("click", () => {
    chips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    activeCategory = chip.textContent.toLowerCase().trim();
    updateCards();
    });
});



const params = new URLSearchParams(window.location.search);

const searchFromAddress = params.get("search");
if (searchFromAddress) {
    searchBox.value = searchFromAddress;
}

const categoryFromAddress = params.get("category");
if (categoryFromAddress) {
    const wanted = categoryFromAddress.toLowerCase().trim();
    chips.forEach((chip) => {
        if (chip.textContent.toLowerCase().trim() === wanted) {
            chips.forEach((c) => c.classList.remove("active"));
            chip.classList.add("active");
            activeCategory = wanted;
        }
    });
}

updateCards();