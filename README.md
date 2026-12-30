# ✉️ AI Email Writer — Full-Stack Web App & Chrome Extension


An end-to-end AI-powered email assistant that generates context-aware, tone-customized email replies in a single click—available both as a **standalone React web app**
and a **native Gmail Chrome Extension** powered by **Spring Boot** and the **Google Gemini API**.

_______________________________________________________________________________________________________

## 🌐 Live Links

* **Web Application:** https://ai-email-writer-flame.vercel.app
* **Chrome Extension (Latest Release):** https://github.com/shlok612/ai-email-writer/releases/latest


> **Note for Reviewers:** The Spring Boot backend is hosted on Render's free tier, which spins down after 15 minutes of inactivity. The very first request may take ~45 seconds to wake the server; subsequent requests respond in 2–4 seconds.

_______________________________________________________________________________________________________

## 🏗️ System Architecture
```text

┌─────────────────────────────┐      ┌─────────────────────────────┐
│   React Web App (Vercel)    │      │  Chrome Extension (Gmail)   │
│  Material UI + Axios        │      │  Manifest V3 + DOM Observer │
└──────────────┬──────────────┘      └──────────────┬──────────────┘
               │           HTTPS POST               │
               │      /api/email/generate           │
               └─────────────────┬──────────────────┘
                                 ▼
               ┌────────────────────────────────────┐
               │  Spring Boot 3 Backend (Docker)    │
               │  Deployed on Render • Java 21      │
               │  Spring WebFlux (WebClient) + CORS │
               └─────────────────┬──────────────────┘
                                 │  x-goog-api-key header
                                 ▼
               ┌────────────────────────────────────┐
               │        Google Gemini API           │
               │      (gemini-flash-latest)         │
               └────────────────────────────────────┘

  ```
___________________________________________________________________________________________________________

Key Features

-> One-Click Gmail Integration: Injects an AI Reply button directly into Gmail's compose toolbar, reads the active email thread, and inserts the generated reply straight into the compose box.
-> Standalone Web Interface: Clean, responsive React + Material UI app for drafting replies outside of Gmail with one-click copy-to-clipboard feedback.
-> Zero-Login Friction: Ready to use immediately without account creation or onboarding barriers.

## 
Chrome Extension Installation

1. Download `email-writer-extension-v1.0.zip` from the https://github.com/shlok612/ai-email-writer/releases/latest.
2. Unzip the downloaded file into a folder on your computer.
3. Open Chrome and go to `chrome://extensions`.
4. Turn on **Developer mode** (top-right toggle).
5. Click **Load unpacked** and select the unzipped folder.
6. Open Gmail, click **Reply** on any email, and use the **AI Reply** button.
