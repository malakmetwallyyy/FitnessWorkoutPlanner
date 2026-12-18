# Fitness & Workout Planner 🏋️

A responsive React web application designed to help users plan workouts, explore exercises, record workout activities, and track their fitness progress through an interactive dashboard.

## About the Project

The Fitness & Workout Planner aims to make workout management easier by helping users organize workout routines, record exercise activities, browse an exercise library, and monitor their fitness progress.

This project is being developed as part of **SW 302 – User Interface Development Course** at Zewail City of Science, Technology and Innovation, Fall 2026.

## Features

- **User Authentication:** Register, log in, and log out using the application's demo authentication system.
- **Home Page:** View a welcome message, weekly workout summary, current streak, and upcoming workout.
- **Workout Dashboard:** View workout statistics, activity summaries, and progress visualizations.
- **Exercise Library:** Browse, search, filter, sort, and explore available exercises.
- **Exercise Details:** View exercise descriptions, instructions, target muscles, equipment, and safety tips.
- **Workout Logging:** Start workouts, select exercises, manage sets, and record completed workout sessions.
- **User Profile:** View and edit personal information and fitness goals.
- **Progress Tracking:** Add and view body measurements and monitor fitness progress.
- **Data Persistence:** Save application data using browser localStorage so it remains available after refreshing the page.
- **Responsive Design:** Access the application on desktop, tablet, and mobile devices.
- **Reusable Components:** Use shared React components to maintain consistent layouts and styling.

## Technologies

- **React:** Building reusable UI components and managing application state.
- **Vite:** Development server and build tool.
- **JavaScript (ES6+):** Application functionality and data handling.
- **Tailwind CSS v4:** Styling and responsive layouts.
- **React Router:** Navigation and routing between application pages.
- **Recharts:** Data visualization and workout charts, if included in the installed project dependencies.
- **Browser localStorage:** Client-side data persistence.

## Team Members

| Name | ID | Role |
|---|---|---|
| Malak Metwally | 202401538 | Team Representative |
| Mariam Sherif | 202401189 | Team Member |
| Osama Mohsen | 202401039 | Team Member |

## Running the Application Locally

### Prerequisites

- Node.js
- npm
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/malakmetwallyyy/FitnessWorkoutPlanner.git
   ```

2. Open the project folder:

   ```bash
   cd FitnessWorkoutPlanner
   ```

3. Navigate to the React application:

   ```bash
   cd frontend-react
   ```

4. Install the required dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL displayed in the terminal (usually `http://localhost:5173/`) in your browser.

## Data and Authentication

The application uses mock data stored in JavaScript files as its initial data source.

React Context is used to share application data and functions between pages. Browser localStorage is used to preserve user information, workouts, exercises, and measurements between sessions.

Authentication is implemented on the frontend for demonstration purposes. It is not connected to a production authentication server or database.

## Project Status

**Phase 3 — React Application Development**

The project has been migrated from the Phase 2 static HTML prototype to a React application. It includes reusable components, client-side routing, shared state management, form validation, interactive features, responsive layouts, and local data persistence.

## UI/UX Design

The UI/UX design and wireframes for the Fitness & Workout Planner were created using Figma.

[View Figma Design](https://www.figma.com/make/bKcGDnDMRCkYMR5HI5lGav/Fitness-Workout-Planner-UI?p=f&t=FjZDvHs9df5HIZQs-0&preview-route=%2Flogin)
