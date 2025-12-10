🌍 Roamio — Smart Travel Planner (Angular + Spring Boot)

Roamio is a modern, user-friendly travel planning platform that helps users create, edit, and manage their trips effortlessly.
It features a clean dashboard, destination exploration, a quick trip planner, and a fully integrated backend for saving trip data.

This repository contains two branches representing the full-stack architecture:

frontend → Angular 17 (standalone components)

backend → Spring Boot 3 + JPA + MySQL

Roamio is designed to be fast, responsive, and visually consistent with a premium travel-app experience.

✨ Key Features
🧭 Dashboard

Beautiful hero banner + quick filters

Search trips by date, budget, destination, travelers

Explore curated destinations

Your Trips list with View / Edit / Delete actions

📝 Quick Trip Planner

Add trip name, dates, travelers, budget, theme

Optional notes and destination city/country

Simple and clean UI

Supports edit mode to modify an existing trip

📘 My Trips Page

See all saved trips in a clean grid layout

Each card shows title, dates, summary

View full details in an organized layout

Edit or delete instantly

🗄️ Backend API (Spring Boot)

REST Endpoints:

POST /api/trips → Create Trip

GET /api/trips → Get All Trips

GET /api/trips/{id} → Get Trip By ID

PUT /api/trips/{id} → Update Trip

DELETE /api/trips/{id} → Delete Trip

🔗 Frontend–Backend Integration

Angular HttpClient for all API calls

CORS enabled

Real data persistence

Full CRUD operations

🏗️ Tech Stack
Frontend

Angular 17

TypeScript

HTML / CSS

Responsive layout with custom theme

Backend

Java 21

Spring Boot 3.5

Spring Data JPA / Hibernate

MySQL (or H2 for quick testing)

🚀 Development (Frontend)

Start development server:

ng serve


Then open browser:
👉 http://localhost:4200/

The app auto-reloads on file changes.

🛠️ Code Scaffolding (Angular CLI)

Generate a new component:

ng generate component component-name


List all schematic tools:

ng generate --help

🏗️ Building the Frontend
ng build


Build files will be located inside the dist/ folder.

🧪 Running Unit Tests
ng test


Runs tests using Karma.

🌐 Running End-to-End Tests
ng e2e


(Choose a testing framework like Cypress or Playwright if needed.)

🔮 Future Enhancements

User authentication

AI-powered itinerary generation

Hotel & flight booking integrations

Saved destinations

Profile customization

🤝 Contributors

Jasnoor Kaur Batra

Nainpreet Kaur

Fariha Tashpia

For more Angular CLI documentation, visit:
https://angular.dev/tools/cli
