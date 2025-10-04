import React from "react";
import { useState } from "react";

function Quote(){

  // Array of quotes
  const quotes = [
    "The best way to get started is to quit talking and begin doing.",
    "Don't let yesterday take up too much of today.",
    "It's not whether you get knocked down, it's whether you get up.",
    "People who are crazy enough to think they can change the world, are the ones who do."
  ];

  // State to store the current quote
  const [quote, setQuote] = useState(quotes[0]);

  // Function to get a random quote
  const getRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  };

    return(
        <div>
            <h1>Random Quotes Generator</h1>
            <p style={{ fontStyle: "italic", fontSize: "20px" }}>{quote}</p>
            <button onClick={getRandomQuote}>Generate Quote</button>
        </div>
    )
}

export default Quote;


// Random Quotes Generator – Project Explanation
// Project Overview

// The Random Quotes Generator is a simple React application that displays a random quote each time the user clicks a button. The project demonstrates the use of React state management, event handling, and conditional rendering.

// Technologies Used

// React – Frontend library for building UI.

// JavaScript (ES6) – Logic and functionality.

// CSS – Styling the app.

// npm – For package management and running the app.

// Features

// Display a Quote

// Initially, the app shows a default quote from a predefined list.

// Generate Random Quote

// A button labeled “Generate Quote” allows the user to get a new random quote each time it is clicked.

// Dynamic Rendering

// The displayed quote updates dynamically using React’s state.

// Responsive and Clean UI

// Simple styling with CSS for better readability and interaction.

// Project Implementation

// Quote Array

// Created an array of quotes stored in the app for demonstration purposes:

// const quotes = [
//   "The best way to get started is to quit talking and begin doing.",
//   "Don't let yesterday take up too much of today.",
//   "It's not whether you get knocked down, it's whether you get up.",
//   "People who are crazy enough to think they can change the world, are the ones who do."
// ];


// React State

// Used useState to keep track of the current quote:

// const [quote, setQuote] = useState(quotes[0]);


// Random Quote Generation

// Added a function to generate a random index and update the state:

// const getRandomQuote = () => {
//   const randomIndex = Math.floor(Math.random() * quotes.length);
//   setQuote(quotes[randomIndex]);
// };


// Event Handling

// Connected the getRandomQuote function to the button’s onClick event:

// <button onClick={getRandomQuote}>Generate Quote</button>


// Rendering

// Displayed the current quote dynamically in JSX:

// <p>{quote}</p>

// Code Structure
// randomquotes/
// ├── node_modules/
// ├── public/
// ├── src/
// │   ├── App.css
// │   ├── App.js
// │   ├── index.css
// │   └── index.js
// ├── package.json
// └── README.md

// How to Run the Project

// Open terminal in the project folder.

// Install dependencies: npm install

// Start the app: npm start

// Open browser at http://localhost:3000 and use the Generate Quote button.

// What to Explain in an Interview

// Project Purpose – A small React app to practice state management and event handling.

// Technologies Used – React, JavaScript, CSS.

// How Randomization Works – Using Math.random() to pick a quote from an array.

// React Concepts Demonstrated –

// useState for dynamic rendering.

// JSX for component-based structure.

// Event handling using onClick.

// Enhancements –

// Can fetch quotes from an API for dynamic content.

// Can add features like categories, author names, or styling improvements.

// Sample Answer in Interview

// “I built a Random Quotes Generator using React. The app displays a random quote from a predefined list every time the user clicks the button. I used useState to store the current quote and onClick event to update it. The project helped me understand React’s state management, dynamic rendering, and basic event handling. I also styled it with CSS for a clean user interface.”


// ***************************

// Random Quotes Generator – Project Explanation Sheet

// Project Screenshot:
// (Add a screenshot of your app showing a quote and the button here)

// Project Overview

// A React application that generates a random quote every time the user clicks a button.
// Purpose: Demonstrates React state management, event handling, and dynamic rendering.

// Technologies Used

// React – Frontend UI library

// JavaScript (ES6) – Logic and functionality

// CSS – Styling

// Features

// Display a default quote on page load.

// Generate a random quote on button click.

// Dynamic UI update using React state.

// Simple, clean, and responsive interface.

// How It Works

// Quote Array – Stores multiple quotes in the app.

// React State (useState) – Tracks the currently displayed quote.

// Random Quote Function – Picks a random quote from the array:

// const getRandomQuote = () => {
//   const randomIndex = Math.floor(Math.random() * quotes.length);
//   setQuote(quotes[randomIndex]);
// };


// Button Event Handler – Calls the function when clicked:

// <button onClick={getRandomQuote}>Generate Quote</button>


// Dynamic Rendering – Quote updates automatically in the UI:

// <p>{quote}</p>

// Project Structure
// randomquotes/
// ├── src/
// │   ├── App.js       # Main component
// │   ├── App.css      # Styling
// │   └── index.js     # Entry point
// ├── public/          # Static assets
// └── package.json     # Dependencies

// How to Run

// Navigate to project folder: cd randomquotes

// Install dependencies: npm install

// Start the development server: npm start

// Open browser: http://localhost:3000

// Interview Talking Points

// Explain purpose of the project.

// Describe React concepts used: useState, event handling, dynamic rendering.

// Explain randomization logic with Math.random().

// Discuss potential enhancements: fetching quotes from an API, adding authors, categories, or styling improvements.