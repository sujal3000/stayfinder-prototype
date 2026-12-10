# StayFinder – Prototype

StayFinder helps people find nearby **hotels** and **banquet halls**, then contact the owner directly by **phone** or **WhatsApp**.

This repository is a small **frontend-only prototype**. It shows the main search-and-contact flow with fictional demo data. There is no backend, login, or real booking.

> **DEMO DATA:** every listing, price, rating, and phone number is fictional. Phone numbers use the pattern `0000000001`–`0000000007`, so they cannot reach anyone. Do not publish real contact details in this data file.

---

## Table of contents

1. [What the prototype does](#1-what-the-prototype-does)
2. [Screens at a glance](#2-screens-at-a-glance)
3. [Project structure](#3-project-structure)
4. [How to run it](#4-how-to-run-it)
5. [How it works](#5-how-it-works)
6. [Changing the demo data](#6-changing-the-demo-data)
7. [Testing checklist](#7-testing-checklist)
8. [Known limitations](#8-known-limitations)
9. [Roadmap (next phases)](#9-roadmap-next-phases)
10. [Technologies](#10-technologies)

---

## 1. What the prototype does

| Feature | Status | Notes |
|---|---|---|
| Home page with hero heading and search bar | ✅ Done | Heading: "Find Your Perfect Stay & Event Destination" |
| Search by city, area, or pincode | ✅ Done | Every word you type must match. `Navi Mumbai` works. |
| Filter by Hotels, Banquet Halls, or both | ✅ Done | Dropdown next to the search box |
| Hotel cards (rating, price per night) | ✅ Done | Ratings are labelled "demo rating" |
| Banquet hall cards (capacity, starting price) | ✅ Done | |
| **Call** button (`tel:` link) | ✅ Done | Shows the number on the card |
| **WhatsApp** enquiry (`wa.me` link) | ✅ Done | Opens WhatsApp with a ready-made message |
| Responsive layout (phone, tablet, desktop) | ✅ Done | Cards stack on small screens |
| Demo-data notice | ✅ Done | Shown on every page view |
| Map, distances, "Use My Location" | ⏳ Planned | See [Roadmap](#9-roadmap-next-phases) |
| Property details page | ⏳ Planned | |
| Filters for price, facilities, rating | ⏳ Planned | |
| Favourites, login, contact form | ⏳ Planned | |
| Database (PHP + MySQL) | ⏳ Planned | Phase 2 |

---

## 2. Screens at a glance

```
┌──────────────────────────────────────────────────────────┐
│  StayFinder                                 [PROTOTYPE]  │  ← Navy top bar
├──────────────────────────────────────────────────────────┤
│                                                          │
│   Find Your Perfect Stay & Event Destination              │  ← Hero (navy)
│   Search nearby hotels and banquet halls...               │
│                                                          │
│   [ City, area or pincode ...  ] [Hotels & Halls ▼] [Search]│  ← Search bar
│                                                          │
├──────────────────────────────────────────────────────────┤
│  DEMO DATA – all listings are fictional                   │  ← Orange notice
│  7 listings found                                         │
│                                                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │
│  │ [picture]    │  │ [picture]    │  │ [picture]    │    │  ← Cards
│  │ HOTEL        │  │ HOTEL        │  │ BANQUET HALL │    │
│  │ Name         │  │ Name         │  │ Name         │    │
│  │ Area, City   │  │ Area, City   │  │ Area, City   │    │
│  │ ₹1,499/night │  │ ₹8,500/night │  │ ₹85,000 start│    │
│  │ [Call] [WA]  │  │ [Call] [WA]  │  │ [Call] [WA]  │    │
│  └──────────────┘  └──────────────┘  └──────────────┘    │
└──────────────────────────────────────────────────────────┘
```

*Simplified sketch. Colours and exact spacing are in `css/style.css`.*

---

## 3. Project structure

```
stayfinder-prototype/
├── index.html        Page layout, search form, and script/style links
├── css/
│   └── style.css     Colours, cards, buttons, responsive rules
├── js/
│   ├── data.js       DEMO listings (the only place to edit sample data)
│   └── app.js        Search logic, card drawing, Call and WhatsApp links
└── README.md         This file
```

| File | Purpose | Edit it when… |
|---|---|---|
| `index.html` | Page structure and search box | You want to change text or add a new section |
| `css/style.css` | Look and feel | You want to change colours, fonts, or card layout |
| `js/data.js` | Demo properties | You want to add, remove, or change listings |
| `js/app.js` | Behaviour | You want to change search rules or the WhatsApp message |

---

## 4. How to run it

### Option A – Open the file (simplest)
1. Download or unzip the project.
2. Double-click `index.html`.
3. It opens in your browser.

### Option B – Run a local server (optional)
Use this if you want a proper `http://localhost` address (for example, to test with VS Code Live Server).

```bash
cd stayfinder-prototype
python -m http.server 8000
```

Then open **http://localhost:8000** in your browser.

### Internet connection
The page loads **Bootstrap 5** from a CDN (`cdn.jsdelivr.net`). Without internet, the layout will look unstyled, but the search still works.

---

## 5. How it works

### 5.1 Page load
1. The browser reads `index.html`.
2. `js/data.js` creates the `LISTINGS` array.
3. `js/app.js` runs `runSearch()` once, so all listings appear immediately.

### 5.2 Searching
When you press **Search** or change the type dropdown:

1. The search text is split into words (`"navi mumbai"` → `["navi", "mumbai"]`).
2. Each listing's **name, city, area, and pincode** are joined into one text string.
3. A listing is kept only if **every** word appears in that string.
4. The type dropdown (`all`, `hotel`, `banquet`) removes the other type.
5. The cards are redrawn and the count is updated.

### 5.3 Cards
`cardHtml(listing)` in `app.js` builds each card:
- A placeholder picture (an SVG drawn in code, labelled "DEMO IMAGE")
- Type, name, area and city, price, and rating or capacity
- **Call** → `tel:+91XXXXXXXXXX` link (the number is shown as text too)
- **WhatsApp** → `https://wa.me/91XXXXXXXXXX?text=…` link

### 5.4 WhatsApp message
When a user taps WhatsApp, the message is:

```
Hello, I found your property on StayFinder. I would like to enquire about availability and pricing.
Property: Sea Breeze Budget Stay
```

The message is built with `encodeURIComponent`, so spaces and line breaks are safe in the link.

### 5.5 Safety in the code
- All listing text is passed through `esc()` before it goes into HTML, so names with symbols such as `&` or `<` do not break the page.
- Prices use Indian number format (`₹85,000`) through `formatRupees()`.

---

## 6. Changing the demo data

Open `js/data.js`. Each listing is one object:

```js
{ id: "H01", type: "hotel", name: "Sea Breeze Budget Stay", city: "Mumbai",
  area: "Bandra West", pincode: "400050", price: 1499, rating: 4.1, phone: "0000000001" }
```

| Field | Meaning |
|---|---|
| `id` | Unique code, for example `H01` (hotel) or `B01` (banquet) |
| `type` | `"hotel"` or `"banquet"` (must be exactly one of these) |
| `name`, `city`, `area`, `pincode` | Shown on the card and used by search |
| `price` | Price per night (hotel) or starting price (banquet), in rupees |
| `rating` | Hotels only. Shown as a demo rating |
| `capacity` | Banquet halls only. Number of guests |
| `phone` | 10 digits, without `+91`. Keep it as a demo number |

**Adding a banquet hall:** copy a banquet line, give it a new `id`, set `type` to `"banquet"`, and fill in `capacity` instead of `rating`.

---

## 7. Testing checklist

- [ ] Opening `index.html` shows all 7 listings with the count "7 listings found".
- [ ] Search `Mumbai` → 4 results (Sea Breeze, Harbour View, Marina Grand, Sunshine Party Lawns).
- [ ] Search `Pune` → 2 hotels and banquet results for Pune only.
- [ ] Search `400050` → only Sea Breeze Budget Stay.
- [ ] Search `zzz` → "No demo listings match" message appears.
- [ ] Change the dropdown to **Banquet Halls** → only halls remain.
- [ ] Press **Call** → phone dialler opens (on a phone) or the link is shown.
- [ ] Press **WhatsApp** → WhatsApp (or WhatsApp Web) opens with the message filled in.
- [ ] Resize the browser to phone width → cards stack in one column, no sideways scrolling.

---

## 8. Known limitations

- **Demo data only.** Nothing is saved to a server.
- **No map, distances, or location.** The "Use My Location" button is not included yet.
- **No details page.** Each card shows only summary information.
- **No filters beyond type.** Price, facilities, and rating filters are not included.
- **Picture placeholders.** Real photos would go in `assets/images/` (not yet created).
- **Internet needed** for the Bootstrap styling.
- **Phone links on desktops** may not open anything. The number is shown as text for that reason.

---

## 9. Roadmap (next phases)

| Phase | Goal |
|---|---|
| **Phase 1 (full)** | Map with OpenStreetMap, "Use My Location" with distances, property details page, price/facility filters, favourites in `localStorage`, contact and login form validation |
| **Phase 2** | PHP backend, MySQL database for properties and enquiries, real login |
| **Phase 3** | Owner dashboard to add and edit listings, photo uploads, enquiry tracking |

---

## 10. Technologies

- **HTML5** – page structure
- **CSS3** – layout and styling (with a small set of colour variables)
- **JavaScript** – search and rendering in plain JavaScript, no framework
- **Bootstrap 5.3** – responsive grid and form styling (loaded from a CDN)

---

*Built as a college project prototype. All names, locations, prices, ratings, and phone numbers are fictional.*
