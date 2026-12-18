/* =====================================================================
   app.js   (used by index.html, explore.html and wishlist.html)

   CHANGED: the whole file was replaced.
   - The old code at the bottom of the file (getWishlist, DESTINATIONS,
     buildCard, "wishlistchange") did not exist anywhere, so it crashed.
     It is removed.
   - The wishlist page uses id="wishlist" and id="empty". The old code
     looked for other ids, so nothing was ever drawn. Fixed.

   What this file does:
     1. toggleMenu()        opens/closes the hamburger menu
     2. wishlist storage    saved in the browser (localStorage)
     3. hearts              work on the home page and the explore page
     4. searchFromhome()    the search box on the home page
     5. wishlist page       draws the saved destinations
   ===================================================================== */

/* ADDED: where the destination pages are, starting from the HTML pages.
   It is the same path explore.html already uses for "View details".
   If you move that folder, change it here. */

   var DETAIL_FOLDER = "../destinations-detail/";

var WISH_KEY = "wishlist";


/* ---------- 1. Hamburger menu ---------- */
function toggleMenu() {
  var menu = document.getElementById("nav-links");
  if (menu) menu.classList.toggle("show");
}


/* ---------- 2. Wishlist storage ---------- */
function getList() {
  try { return JSON.parse(localStorage.getItem(WISH_KEY)) || []; }
  catch (e) { return []; }
}

function saveList(list) {
  try { localStorage.setItem(WISH_KEY, JSON.stringify(list)); }
  catch (e) { /* storage blocked: nothing is saved, the page still works */ }
}

/* "Koh Rong Samloem" -> "koh-rong-samloem". Used as the destination's ID,
   so the same place is the same ID on the home page and the explore page. */
function slug(text) {
  return text.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

function isSaved(id) {
  return getList().some(function (d) { return d.id === id; });
}

/* Adds the destination if it is not saved yet, removes it if it is.
   Returns true when it is saved afterwards. */
function toggleSaved(item) {
  var list = getList();
  var saved = list.some(function (d) { return d.id === item.id; });
  if (saved) {
    list = list.filter(function (d) { return d.id !== item.id; });
  } else {
    list.push(item);
  }
  saveList(list);
  updateCount();
  return !saved;
}

/* The number in "My Wishlist(0)" in the navbar */
function updateCount() {
  var el = document.getElementById("wish-count");
  if (el) el.textContent = getList().length;
}

/* Link to a destination's own page */
function detailUrl(name) {
  return encodeURI(DETAIL_FOLDER + name + "/index.html");
}


/* ---------- 3. Hearts (home page + explore page) ---------- */

function textOf(parent, selector) {
  var el = parent.querySelector(selector);
  return el ? el.textContent.trim() : "";
}

/* url("https://...") -> https://...   (explore cards use a CSS background) */
function backgroundOf(el) {
  if (!el) return "";
  var bg = getComputedStyle(el).backgroundImage;
  return bg === "none" ? "" : bg.replace(/^url\(["']?|["']?\)$/g, "");
}

/* "📍 Siem Reap" -> "Siem Reap"  (removes the icon in front) */
function cleanPlace(text) {
  return text.replace(/^[^A-Za-z]+/, "").trim();
}

/* Reads one destination card. Works for the home cards and the explore cards. */
function readCard(card) {
  var name = textOf(card, "h3");
  var img = card.querySelector("img");
  return {
    id: slug(name),
    name: name,
    province: cleanPlace(textOf(card, ".province") || textOf(card, ".place")),
    category: textOf(card, ".badge-tag") || textOf(card, ".tag"),
    desc: textOf(card, ".desc"),
    image: img ? img.src : backgroundOf(card.querySelector(".card-img"))
  };
}

function paintHeart(heart, saved) {
  heart.classList.toggle("saved", saved);          /* .heart.saved is in global.css */
  heart.textContent = saved ? "\u2665" : "\u2661"; /* filled / empty heart */
  heart.setAttribute("aria-pressed", saved ? "true" : "false");
}

function setupHearts() {
  document.querySelectorAll(".card .heart").forEach(function (heart) {
    var card = heart.closest(".card");
    paintHeart(heart, isSaved(slug(textOf(card, "h3"))));

    heart.addEventListener("click", function () {
      paintHeart(heart, toggleSaved(readCard(card)));
    });
  });
}


/* ---------- 4. Home page search box ----------
   ADDED: index.html already had onsubmit="searchFromhome(event)", but this
   function did not exist, so the Search button did nothing.
   It opens explore.html and passes the typed words in the address
   (explore.html?search=beach). search.js reads them there. */
function searchFromhome(event) {
  event.preventDefault();
  var input = document.getElementById("home-search-input");
  var text = input ? input.value.trim() : "";
  window.location.href = "explore.html" + (text ? "?search=" + encodeURIComponent(text) : "");
}


/* ---------- 5. Wishlist page ---------- */

/* Small helper: makes an element with a class and some text */
function make(tag, className, text) {
  var node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function showWishlist() {
  var grid = document.getElementById("wishlist");
  if (!grid) return;                       /* not the wishlist page */

  var list = getList();
  grid.innerHTML = "";
  document.getElementById("empty").hidden = list.length > 0;

  list.forEach(function (d) {
    var card = make("article", "card");

    var img = make("img");
    img.src = d.image;
    img.alt = d.name;
    card.appendChild(img);

    var body = make("div", "card-body");
    body.appendChild(make("span", "badge-tag", d.category));
    body.appendChild(make("h3", "", d.name));
    body.appendChild(make("p", "province", d.province));
    body.appendChild(make("p", "desc", d.desc));

    var actions = make("div", "card-actions");

    var view = make("a", "btn btn-outline", "View details");
    view.href = detailUrl(d.name);
    actions.appendChild(view);

    var remove = make("button", "btn btn-remove", "Remove");
    remove.type = "button";
    remove.addEventListener("click", function () {
      saveList(getList().filter(function (x) { return x.id !== d.id; }));
      updateCount();
      showWishlist();
    });
    actions.appendChild(remove);

    body.appendChild(actions);
    card.appendChild(body);
    grid.appendChild(card);
  });
}


/* ---------- Start ---------- */
document.addEventListener("DOMContentLoaded", function () {
  updateCount();
  setupHearts();
  showWishlist();
});

/* If the wishlist changes in another tab, update this tab too */
window.addEventListener("storage", function () {
  updateCount();
  showWishlist();
});