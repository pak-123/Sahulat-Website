# Sahulat — One App for Everyday Services (FemHack 2026 · MWAD-B)

Responsive customer-facing Home Services web UI for **Sahulat**, designed following the official FemHack 2026 MWAD-B design system.

---

## Tech Stack

- **HTML5** (semantic landmarks, native form constraints, `<details>` responsive mobile menu)
- **CSS3** (`css/style.css` design tokens, `:user-invalid` / `:user-valid` validation states, `@custom-variant dark`)
- **Tailwind CSS v4** (utility layout, responsive grids, spacing in steps of 8px)
- **SweetAlert2** (confirmation and status update notifications)
- **Modular Vanilla JS (`js/sahulat-preferences.js`, `js/sahulat-app.js`)**:
  - Persists Light/Dark mode and English/Urdu RTL preferences across all 5 pages via `localStorage`.
  - Loads all **180 Karachi providers** dynamically from `data/providers.json` with live Category, Service, Area, and Keyword filtering.
  - Saves new bookings in `localStorage` (`sahulat_bookings`) and manages status updates (`Pending`, `Confirmed`, `Completed`, `Cancelled`).

---

## Screens Implemented

1. **Landing Page (`index.html`)**
   - Top navigation bar (`Sahulat` logo + `one app for everyday services`, navigation links, English/Urdu toggle, Dark/Light theme toggle, `Book a Service` CTA, responsive mobile menu).
   - Mint Surface hero highlighting **180 Local Providers · 17 Everyday Services · 12 Karachi Areas**, live search bar routing to `providers.html?q=...`, quick popular service links, `Explore Services` CTA, and unbranded home technician photography.
   - Four service category cards (**Home Services**, **Health**, **Bills & Top-ups**, **Education**) linking directly to filtered provider views, followed by an interactive **All 17 Everyday Services & PKR Rate Ranges** directory (`S001`–`S017`).
   - **Why Choose Sahulat** (ID verification, female provider requests, confirmed quote enforcement, 2-hour free cancellation, Raast/JazzCash/Easypaisa/Card/Cash, 60-minute no-show refunds), **How It Works**, Contact section, and global footer.

2. **Provider Listing (`providers.html`)**
   - Loads all **180 official Karachi providers** directly from `data/providers.json`.
   - Displays 17 featured specialists by default (1 per service `S001`–`S017`) with a **Browse All 180 Karachi Providers** toggle.
   - Live filtering by **Category**, **Service (`S001`–`S017`)**, **Karachi Area (all 12 neighbourhoods)**, and **Keyword Search**, plus clean empty-results handling and `View Profile` / `Book Now` actions.

3. **Provider Profile (`provider-profile.html`)**
   - Dynamically renders any selected provider via `?id=PXXXX` (defaulting to **Asad Raza `P0052`**) with experience, average rating, PKR price range, Karachi areas served, availability schedule, rate guide, reviews, and pre-filled `Book Now` CTA.

4. **Booking Form (`booking.html`)**
   - Pre-fills provider/service from URL parameters (`?provider=...&service=...`) and updates the live service reference card when switching services.
   - Validates Full Name, Phone Number (`03XX-XXXXXXX`), Service (`S001`–`S017`), Karachi Area (12 areas), Preferred Date, Time Slot (`09:00`–`19:00`), and Notes.
   - Persists submitted requests to `localStorage` (`sahulat_bookings`) as `"Pending"` and displays a SweetAlert2 confirmation with direct navigation to `my-bookings.html`.

5. **My Bookings (`my-bookings.html`)**
   - Loads saved household bookings from `localStorage` (pre-seeded on first visit with representative records across **Pending**, **Confirmed**, **Completed**, and **Cancelled**).
   - Interactive status filter chips, booking cancellation workflow with `localStorage` persistence, Clear All action, and clean Empty State with sample restore / Explore Services CTAs.

6. **Responsive Breakpoints & Stretch Goals**
   - Verified layout safety at **375px** (mobile), **768px** (tablet), and **1280px** (desktop) with zero horizontal overflow.
   - **Cross-Page Dark Mode Toggle**: Persists light/dark theme across all 5 pages without contrast loss.
   - **Cross-Page English / Urdu Toggle**: Switches copy, placeholders, `lang`, and `dir="rtl"` dynamically across all 5 pages.

---

## Sahulat Design System (Light & Dark Modes)

| Token | Light Hex | Dark Hex | Role |
|---|---|---|---|
| Sahulat Green | `#1E7A3E` | `#2E9B4F` | Primary buttons and links |
| Fresh Green | `#2E9B4F` | `#4ADE80` | Accents and success |
| Sahulat Blue | `#1D5FA8` | `#6EB1F7` | Secondary actions and info |
| Ink | `#0F2A4A` | `#F1F6FA` | Headings |
| Mint Surface | `#F3F8F4` | `#0F202D` | Card and section backgrounds |
| Page Canvas | `#FFFFFF` | `#0A1520` | Page background |
| Body Text | `#2B3644` | `#CBD8E4` | Paragraphs |

Font: **Inter** & **Noto Naskh Arabic** (Google Fonts) — Headings 600–700, Body 400, Navigation & Buttons 500–600.

---

## Honest Scope Notes

- **Client-Side Persistence Only:** All bookings are stored locally in browser `localStorage` (`sahulat_bookings`) alongside theme (`sahulat_theme`) and language (`sahulat_lang`); no external backend server or payment gateway API is connected.
- **Provider Directory Data:** Service providers are loaded client-side from the static `data/providers.json` dataset.

---

## Project Structure

```text
sahulat/
├── index.html
├── providers.html
├── provider-profile.html
├── booking.html
├── my-bookings.html
├── css/
│   └── style.css
├── js/
│   ├── sahulat-preferences.js
│   └── sahulat-app.js
├── data/
│   └── providers.json          # 180 official Karachi providers
├── src/assets/images/          # 13 clean unbranded professional photographs
├── public/assets/
│   ├── aistudio/               # Official Sahulat Karachi Data Pack CSVs & policy docs
│   └── vendor/sweetalert2.*
└── README.md
```

---

## AI Tools & Assets Declaration

- UI layout, Tailwind CSS styling, and clean unbranded photographic image assets (`src/assets/images/`):
  - `hero_home_services_1796547274013.jpg`
  - `provider_plumber_unbranded_1796552344947.jpg`
  - `service_electrician_karachi_1796552346155.jpg`
  - `service_cleaning_appliances_1796547276834.jpg`
  - `service_carpenter_karachi_1796553120948.jpg`
  - `service_pest_control_karachi_1796553121861.jpg`
  - `service_health_care_1796547275040.jpg`
  - `service_lab_test_home_1796553122478.jpg`
  - `service_physio_karachi_1796553122673.jpg`
  - `service_bills_digital_1796552346704.jpg`
  - `service_education_tutoring_1796547275684.jpg`
  - `service_quran_tutor_1796553122944.jpg`
  - `service_coding_class_1796553123404.jpg`
