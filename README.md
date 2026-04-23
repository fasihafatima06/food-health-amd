# HyderabadBite

HyderabadBite is a responsive, local-first meal tracking web app focused on Hyderabad dishes. It is built to feel fast, clean, and mobile-friendly, with no external APIs and no authentication.

## What It Does

- Shows a welcome header with user name, date, meal period, streak, and calorie summary
- Lets the user switch between Breakfast, Lunch, and Dinner categories
- Displays a grid of Hyderabad food items with image, calories, macros, tags, and expandable details
- Includes an assistant chat panel with quick suggestion chips and mood selection
- Saves data in `localStorage`
- Supports light and dark theme toggle
- Works well on mobile and desktop

## Main Features

- Seeded profile for Arjun
- Calorie progress bar with daily breakdown
- Accordion-style meal categories
- “Add to today” meal logging
- Rule-based chatbot with no API calls
- Image fallback to emoji if an image fails
- Responsive layout

## Files

- `index.html` - app structure
- `style.css` - all styling and responsive layout
- `script.js` - app logic, storage, chatbot, and interactions

## How To Run

1. Put `index.html`, `style.css`, and `script.js` in the same folder.
2. Open `index.html` in a browser.

## Notes

- No database
- No backend required
- No external libraries required
- All behavior runs locally in the browser
