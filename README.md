# Badminton Flaps

Badminton Flaps is a browser-based arcade game inspired by Flappy Bird. Instead of guiding a bird through pipes, the player controls a shuttlecock and tries to survive as long as possible while passing through a moving field of badminton rackets.

## Overview

This project started from an existing packaged Flappy Bird-style Unity build and was reworked into a deployable web game. The current playable version is a lightweight desktop-friendly browser game built with HTML, CSS, and JavaScript.

## Tech Stack

- HTML5
  - Defines the game page structure, HUD, controls, and canvas container.
- CSS3
  - Handles the responsive full-screen layout, overlay styling, glassmorphism UI, and desktop/mobile visual behavior.
- JavaScript
  - Powers the gameplay loop, collision detection, obstacle spawning, score tracking, restart flow, input handling, and canvas rendering.
- HTML5 Canvas API
  - Used to draw the shuttlecock, rackets, background, clouds, court, overlays, and live gameplay state in real time.
- Local Storage
  - Stores the best score in the browser so high scores persist across refreshes.

## Core Features

- Full-screen browser gameplay
  - The game is designed to fill the browser viewport instead of staying inside a small mobile-style frame.
- Badminton theme
  - The player controls a shuttlecock instead of a bird.
  - Obstacles are badminton rackets instead of pillars.
- Responsive layout
  - The HUD and controls adjust to different screen sizes while keeping the game playable on both desktop and smaller screens.
- Multiple input methods
  - Supports mouse click, touch/pointer input, and keyboard `Space`.
- Score tracking
  - Displays current score and best score during play.
- Persistent best score
  - Uses browser storage to remember the highest score.
- Restart flow
  - Players can restart quickly after a match ends.
- Lightweight deployment
  - No build system or framework is required. The game can be hosted as a static site.

## Gameplay

- Start the match by clicking/tapping the game area or using the start button.
- Tap, click, or press `Space` to flap the shuttlecock upward.
- Avoid hitting the rackets, ceiling, or floor.
- Score points by successfully passing each racket set.

## Project Structure

- [index.html](C:/Users/hp/Desktop/pdf/Flappy Bird/index.html)
  - Main page markup and game container.
- [styles.css](C:/Users/hp/Desktop/pdf/Flappy Bird/styles.css)
  - Layout, responsive behavior, overlays, and visual styling.
- [game.js](C:/Users/hp/Desktop/pdf/Flappy Bird/game.js)
  - Core gameplay logic and canvas drawing code.
- `Flappy Bird.exe`, `Flappy Bird_Data/`, `MonoBleedingEdge/`
  - Original packaged desktop build kept in the repository for reference.

## How To Run

Since this is a static web project, you can run it in either of these ways:

1. Open [index.html](C:/Users/hp/Desktop/pdf/Flappy Bird/index.html) directly in a browser.
2. Serve the folder with any static server and open the local URL.

## Deployment Options

This project is well suited for static hosting platforms such as:

- Vercel
- Netlify
- GitHub Pages
- Cloudflare Pages

Because the web version uses plain static files, deployment is simple and does not require a backend.

## Notes

- The current playable version is the browser game.
- The original Unity source project is not present in this repository.
- The included Windows Unity build is preserved, but the actively editable version is the HTML/CSS/JavaScript implementation.
