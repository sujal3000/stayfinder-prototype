// app.js - search, render cards, and build Call / WhatsApp links.

// Formats 1499 as "₹1,499"
function formatRupees(n) {
  return "₹" + Number(n).toLocaleString("en-IN");
}

// Escapes text before putting it into HTML
function esc(text) {
  return String(text).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

// Message sent to WhatsApp when a user taps the button
function enquiryMessage(listing) {
  return "Hello, I found your property on StayFinder. I would like to enquire about availability and pricing.\nProperty: " + listing.name;
}

// Draws one card for a listing
function cardHtml(listing) {
  const isHotel = listing.type === "hotel";
  const priceText = formatRupees(listing.price) + (isHotel ? " / night" : " starting");
  const extra = isHotel ? "Rating " + listing.rating.toFixed(1) + " (demo)" : "Capacity " + listing.capacity + " guests";
  const waUrl = "https://wa.me/91" + listing.phone + "?text=" + encodeURIComponent(enquiryMessage(listing));
  return (
    '<div class="col-md-6 col-lg-4"><div class="card-prop">' +
      '<img src="data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="170"><rect width="400" height="170" fill="#142B49"/><text x="200" y="95" fill="#F59E0B" font-family="Arial" font-size="20" text-anchor="middle">' + esc(isHotel ? "HOTEL" : "BANQUET HALL") + '</text></svg>') + '" alt="">' +
      '<div class="body">' +
        '<h5>' + esc(listing.name) + '</h5>' +
        '<p class="small text-muted mb-1">' + esc(listing.area + ", " + listing.city) + '</p>' +
        '<p class="small mb-2">' + esc(extra) + '</p>' +
        '<p class="price mb-0">' + priceText + '</p>' +
      '</div>' +
      '<div class="actions">' +
        '<a class="btn btn-outline-primary btn-sm" href="tel:+91' + listing.phone + '">Call</a>' +
        '<a class="btn btn-wa btn-sm" target="_blank" rel="noopener" href="' + waUrl + '">WhatsApp</a>' +
      '</div>' +
    '</div></div>'
  );
}

// Filters by type and by city/area/pincode text, then redraws the cards
function runSearch() {
  const text = document.getElementById("searchText").value.trim().toLowerCase();
  const type = document.getElementById("typeSelect").value;
  const matches = LISTINGS.filter(function (l) {
    if (type !== "all" && l.type !== type) return false;
    if (!text) return true;
    const haystack = (l.name + " " + l.city + " " + l.area + " " + l.pincode).toLowerCase();
    return text.split(/\s+/).every(function (word) { return haystack.indexOf(word) !== -1; });
  });
  document.getElementById("results").innerHTML = matches.map(cardHtml).join("");
  document.getElementById("resultCount").textContent =
    matches.length + (matches.length === 1 ? " listing" : " listings") + " found";
}

document.getElementById("searchForm").addEventListener("submit", function (event) {
  event.preventDefault();
  runSearch();
});
document.getElementById("typeSelect").addEventListener("change", runSearch);
runSearch();
