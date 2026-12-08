# 🤖 AI Prompts Used – Swachh Jabalpur

This file documents the structured AI prompts used to design, build, and refine the **Swachh Jabalpur – Smart Waste Management** hackathon project. Keeping a prompt log helps students explain their AI-assisted workflow clearly to hackathon judges.

---

## 1. Main Project Prompt
> Create a simple, modern and attractive website called **Swachh Jabalpur – Smart Waste Management** for an interschool AI Hackathon. Keep the project beginner-friendly for a Class 9–12 student using plain HTML, CSS, and JavaScript. Include a green and white theme, City Cleanliness Dashboard, Report Garbage form saved in `localStorage`, simulated Garbage Hotspot Map for Jabalpur localities, Waste Classifier (Plastic, Paper, Glass, Food Waste, Metal), simulated Eco Points & Leaderboard, and full English + Hindi language support.

---

## 2. UI & Design Prompt
> Design a responsive green-and-white CSS stylesheet (`style.css`) with clean cards, soft shadows, smooth hover animations, mobile hamburger menu, and accessible contrast. Avoid external UI frameworks so students can read and customize every style easily.

---

## 3. Interactive Logic & Bilingual Prompt
> Write modular, well-commented JavaScript (`script.js`) that:
> - Seeds simulated default complaints and recycled waste totals on first load.
> - Saves new complaints and simulated Eco Points in `localStorage`.
> - Translates all interface labels, classifier results, hotspot descriptions, and dashboard metrics between English and Hindi (`EN / हिंदी`).
> - Includes a "Reset Demo Data" button for easy live hackathon presentations.

---

## 4. Custom SVG Map Prompt
> Build an offline-friendly visual hotspot map of Jabalpur inside `index.html` using inline SVG (showing city roads and the Narmada River near Gwarighat) with clickable pulsing pins for Sadar Bazaar, Garha, Vijay Nagar, Wright Town, Adhartal, and Gwarighat, clearly labeled as simulated data.

---

## 5. Testing & Verification Prompt
> Test every button, form submission, `localStorage` update, waste classifier category, hotspot pin click, English/Hindi switch, and responsive layout in a real browser to verify there are zero console errors and all features work smoothly.
