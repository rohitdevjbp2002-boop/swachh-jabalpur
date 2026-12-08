# 🌿 Swachh Jabalpur – Smart Waste Management

**Tagline:** *"Clean Jabalpur, Green Jabalpur"*  
**Project Type:** Interschool AI Hackathon Prototype (Beginner-Friendly Web App)

---

## 🎯 Problem & Goal
Urban waste management and improper garbage sorting are major civic challenges. **Swachh Jabalpur** helps students and citizens of Jabalpur keep their city clean by:
1. Reporting local garbage issues in seconds.
2. Viewing simulated garbage hotspots across Jabalpur neighborhoods.
3. Learning how to sort waste properly (Blue vs. Green dustbin) using a Smart Waste Classifier.
4. Earning simulated **Eco Points** and competing on a friendly city leaderboard.

---

## ✨ Features Included
- **Home Page & Cleanliness Pulse:** Clean green-and-white theme with a live Cleanliness Index meter.
- **City Cleanliness Dashboard & Track Complaint:** Displays Total, Resolved, and Pending/In Progress complaints, Recycled Waste statistics, and a **Track Your Complaint** lookup by unique Complaint ID (`JBP-1001`, etc.) with a 3-step status progress bar (`Pending` → `In Progress` → `Resolved`).
- **Report Garbage Form:** Optional name, Jabalpur locality selector (Wright Town, Sadar Bazaar, Garha, Vijay Nagar, Gwarighat, etc.), problem type, short description, unique Complaint ID generation, success message with ID, one-time `+20` Eco Points reward per complaint, and `localStorage` persistence.
- **Demo Admin Dashboard:** Allows filtering/searching complaints and updating any complaint's status between `Pending`, `In Progress`, and `Resolved`.
- **Garbage Hotspot Map (Simulated):** Interactive custom SVG map of Jabalpur + visual locality cards with priority badges (`High`, `Medium`, `Clean`) and a one-click **Report Here** shortcut.
- **Smart Waste Classifier:** Interactive selector for **Plastic, Paper, Glass, Food Waste, and Metal** showing waste category, recommended dustbin color, disposal suggestion, and environmental impact.
- **Eco Points & Leaderboard (Simulated):** Earn points for reporting (`+20` once per complaint), classifying waste (`+5`), and taking the Clean Jabalpur Pledge (`+10`).
- **English & Hindi Support:** One-click `🌐 हिंदी / English` toggle in the top navbar.

---

## 📁 Project Files
```text
swachh-jabalpur/
├── index.html   # Page structure and all website sections
├── style.css    # Green & white responsive styling and animations
├── script.js    # Interactive logic, bilingual translations, localStorage
├── README.md    # Project overview and instructions
└── PROMPTS.md   # AI prompts used to build and refine this project
```

---

## 🚀 How to Run the Website

### Method 1: Direct Open (Simplest!)
1. Open the project folder on your computer.
2. Double-click **`index.html`**.
3. It will open right away in Chrome, Edge, or any web browser — **no internet, API keys, or backend server required!**

### Method 2: Using VS Code Live Server (Optional)
1. Open the project folder in **VS Code**.
2. Install/use the **Live Server** extension.
3. Right-click `index.html` → **Open with Live Server**.

---

## 🛠️ How Students Can Easily Edit It
- **Change Colors:** Open `style.css` and edit the `:root` variables at the top (`--green-600`, `--green-700`, etc.).
- **Add More Jabalpur Areas:** Open `index.html` and add another `<option>` inside `#localitySelect`, or add a hotspot object in `HOTSPOTS` inside `script.js`.
- **Edit Waste Tips or Translations:** Open `script.js` and edit `WASTE_GUIDE` or `TRANSLATIONS`.

---

## 🎤 Quick Hackathon Demo Script (2 Minutes)
1. **Start at Home:** Show the tagline *"Clean Jabalpur, Green Jabalpur"* and switch between **English and हिंदी** to impress the judges.
2. **Submit & Track a Complaint:** Go to *Report Garbage*, submit a demo report, copy the generated **Complaint ID** (e.g., `JBP-1006`), click **Track This Complaint**, and refresh the page to prove `localStorage` persistence.
3. **Update Status in Admin Dashboard:** Scroll to **Demo Admin Dashboard**, change the complaint status from `Pending` → `In Progress` → `Resolved`, and show the Dashboard & Track Complaint views updating live without duplicating Eco Points.
4. **Explore Hotspots:** Click a pin on the *Garbage Hotspot Map* and explain that sample hotspot data is simulated for demonstration.
5. **Show the Classifier:** Click *Plastic* and *Food Waste* in the *Smart Waste Classifier* to demonstrate Blue vs. Green bin sorting.
6. **Reset Between Judges:** Click **🔄 Reset Demo Data** in the Dashboard to restore clean starting numbers before the next round!

---

> **Disclaimer:** All hotspot counts, recycled totals, Eco Points, and leaderboard entries are **simulated demo data** stored locally in the browser using `localStorage`. No real municipal APIs or external databases are used.
