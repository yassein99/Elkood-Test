# 🦷 Dentist Flow - Modern Reservation Management System

![Vue 3](https://img.shields.io/badge/Vue.js-3.x-4FC08D?style=for-the-badge&logo=vue.js)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.x-7952B3?style=for-the-badge&logo=bootstrap)
![Vite](https://img.shields.io/badge/Vite-Fast-646CFF?style=for-the-badge&logo=vite)
![Axios](https://img.shields.io/badge/Axios-HTTP-5A29E4?style=for-the-badge&logo=axios)
![i18n](https://img.shields.io/badge/i18n-Bilingual-42b883?style=for-the-badge&logo=vue.js)
![GitHub](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github)

**Dentist Flow** is a high-performance, responsive web application designed to streamline patient management in dental clinics.
It provides a real-time dashboard for tracking patient journeys from arrival to treatment completion, with full support for **Arabic/English** languages and **Dark Mode**.

---

## 🌟 Key Features

### 1. **Interactive Dashboard**
The core of the application is a Kanban-style board that visualizes the patient flow:
- **📅 Upcoming Appointments:** View scheduled patients for the day.
- **waiting Waiting Room:** Track patients who have arrived and are ready for treatment.
- **🩺 In Treatment:** Monitor the patient currently in the chair.

### 2. **Global Reach & Accessibility**
- **🌍 Bilingual Support:** Fully localized for **English** and **Arabic**, including automatic **RTL (Right-to-Left)** layout adjustments.
- **🌙 Dark Mode:** A stunning, high-contrast dark theme that is easy on the eyes for night shifts.

### 3. **Smart Patient Cards**
Each patient is represented by a card with intelligent status indicators:
- **🔴 Emergency:** Highlighted in red for immediate attention.
- **🔵 Walk-in:** Distinct blue styling for direct arrivals.
- **🟡 Scheduled:** Standard yellow styling for booked appointments.

### 4. **Seamless Workflow**
- **One-Click Actions:** Context-aware buttons (e.g., "Mark Arrived", "Start Treatment", "Finish") appear only when relevant.
- **Real-time Updates:** Smooth animations when moving patients between columns using `Animate.css` and Vue Transitions.

### 5. **Robust Reservation System & Data**
- **Comprehensive Form:** Capture essential details: Name, Phone, Blood Type, Reservation Type, Date, and Time.
- **Backend Simulation:** Uses **Axios** to fetch patient data from a local JSON file, simulating a real API integration.
- **Data Validation:** Prevents incomplete entries with strict form validation (customized for both languages).

---

## 🛠 Technology Stack

This project leverages a modern frontend stack to ensure speed, scalability, and maintainability:

| Technology | Purpose |
|------------|---------|
| **Vue 3** | Core framework using the Composition API (`<script setup>`) for clean and reactive code. |
| **Vite** | Next-generation build tool for lightning-fast development and optimized production builds. |
| **Bootstrap 5** | Responsive grid system and utility classes for rapid UI development. |
| **SCSS (Sass)** | Custom styling variables, mixins, and advanced RTL overrides. |
| **Vue I18n** | Internationalization library for managing translations and text direction. |
| **Axios** | Promise-based HTTP client for data fetching. |
| **Animate.css** | Library for enhancing user interactions with smooth entrance and exit animations. |

---

## 🚀 Getting Started

Follow these steps to set up the project locally:

### Prerequisites
- **Node.js** (v16.0.0 or higher)
- **npm** (v7.0.0 or higher)

### Installation

1. **Navigate to the project folder:**
   ```bash
   cd dentist-app-yassein-elkoode-test
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Access the application:**
   Open your browser and visit `http://localhost:5173`.

---

## 📂 Project Structure

The codebase follows a modular and scalable architecture:

```bash
src/
├── components/
│   ├── BookingForm.vue       # Modal component for adding/editing reservations
│   ├── PatientCard.vue       # Reusable card component displaying patient info & actions
│   ├── StatusColumn.vue      # Flexible container component for patient lists
│   └── ConfirmationModal.vue # Reusable confirmation dialog
├── locales/
│   ├── en.json               # English translation strings
│   └── ar.json               # Arabic translation strings
├── styles/
│   └── main.scss             # Global styles, variables, RTL overrides, and Dark Mode logic
├── i18n.js                   # Vue I18n configuration setup
├── App.vue                   # Main application layout, state management, and API logic
└── main.js                   # Application entry point & library imports

public/
└── data/
    └── patients.json         # Simulated backend dataset
```

---

## 🎨 Design Philosophy

- **Adaptability:** The UI seamlessly adapts to both LTR and RTL directions without breaking layout or alignment.
- **Color Psychology:** Used industry-standard medical colors (Blues/Teals) for trust, with urgency colors (Red) used sparingly for critical statuses.
- **Feedback Loops:** Toast notifications and smooth transitions provide immediate feedback for every user action.

---

## 🔮 Future Improvements

- **Drag & Drop:** Implement `vuedraggable` for even more intuitive patient management.
- **Search & Filter:** Functionality to search for a specific patient by name or phone number.
- **Auth Integration:** Add login/signup functionality for staff members.

---

## 🔗 GitHub

You can find the source code and contribute to this project on GitHub:
[Link to Repository](https://github.com/yassein99/Elkood-Test)

---

## 📄 License

This project was developed as a technical assessment for **ELKOOD**.
Code is available for review and evaluation purposes.

---

**Developed with ❤️ by Yassein Yassein**
