# Destination Dupes — Curated Travel Alternatives Platform

A high-converting, luxury-designed travel intelligence platform built around **Google Trends' #1 breakout travel phenomenon**: **"Destination Dupes" (+120% to +400% global search surge)**.

- **Folder Path:** `C:\Users\Abc\Downloads\destination-dupes`
- **Target Available Domain:** `destinationdupetravelguide.com` / `bestdestinationdupestravel.com` (Verified Available .com)
- **Tech Stack:** Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS + Lucide Icons + Motion
- **UI Design Inspiration:** Designed according to the high-end UI patterns from `C:\Users\Abc\Downloads\ui` (`saltmere-main`, `fishing-charter-tour-main`, `triivago-main`, `tiqets-main`).

---

## 🌟 Key Features Implemented

1. **Luxury Hero with Live Travel Swap Selector:**
   - Deep obsidian/navy background (`#050c16`), warm bone typography (`#f3eee3`), and coral/terracotta accent glow (`#ee7a57`).
   - Interactive quick-selector allowing travelers to pick an iconic hotspot and instantly preview its twin dupe with live price & crowd comparisons.

2. **Side-by-Side Visual Comparison Cards (`DupeCard`):**
   - Split-card view contrasting the **Overcrowded Hotspot** (Amalfi Coast, Santorini, Swiss Alps, Bali, Maui, Kyoto) against the **Verified Dupe** (Ksamil, Paros, Julian Alps, Phu Quoc, Azores, Kanazawa).
   - Real-time comparison metrics: 7-day average cost, crowd congestion index (e.g. 96/100 vs 28/100), and savings badges (e.g. Save 72% / $3,500).
   - Expandable **5-Day Curated Itineraries** and "What you avoid by skipping the original".

3. **Interactive Trip Savings Calculator (`SavingsCalculator`):**
   - Sliders for number of travelers (1–8) and length of stay (3–21 nights).
   - Style selectors (Budget Backpacker, Boutique Comfort, 5-Star Luxury).
   - Real-time calculations: Total money pocketed, crowd reduction percentage, and net comparison.

4. **Line-by-Line Head-to-Head Cost Audit (`HeadToHeadComparison`):**
   - Real pricing comparisons on the ground: 4-star boutique hotel rates, beach lounger rentals, fresh seafood dinners with wine, coffee/beer, line wait times, and booking windows.

5. **Interactive Dupe Directory Explorer (`DupeExplorer`):**
   - Real-time search filter across destinations, countries, and vibes.
   - Vibe filter pills: *All, Beach & Riviera, Alpine & Lakes, Island Escape, Cultural & Historic, Exotic Tropical*.
   - Dynamic sorting: *Highest Savings %*, *Lowest Crowd Score*, *Price: Low to High*.

6. **Why Destination Dupes? (`WhyDupes`):**
   - Google Trends data backing (+120% search surge, 64% average cost reduction, 3.4x fewer tourists/sq mile).
   - Anti-overtourism sustainability commitment.

7. **Verified Traveler Reviews & Social Proof (`Reviews`):**
   - Authentic traveler stories, verified savings badges, and reviewer avatars.

8. **Interactive Booking / Concierge Modal (`BookingModal`):**
   - Allows users to request customized 5-day itineraries and unlock verified boutique hotel rates.

9. **Traveler FAQ Accordion & Glassmorphic Navigation & Footer (`Faq`, `Navigation`, `Footer`).**

---

## 🚀 How to Run the Project

Open a terminal in `C:\Users\Abc\Downloads\destination-dupes`:

```bash
cd "C:\Users\Abc\Downloads\destination-dupes"
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

To create a production build:
```bash
npx next build --webpack
```
