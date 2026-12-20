# Ashvin Shiyani · Portfolio

Live site: [ashvin-shiyani.github.io/Portfolio](https://ashvin-shiyani.github.io/Portfolio/)

My personal portfolio. I'm a Computer Science Co-op student at Acadia University and a Technical Systems Analyst co-op at RBC.

The page is a dotted notebook that a fountain pen writes as you scroll. The pen writes my name, then each section heading, circles the steps in my process, draws icons and ticks the projects. Whatever the pen writes stays put. Visitors can scribble anywhere with a mouse, and their ink evaporates after 5 seconds. After 20 seconds of inactivity, the pen writes a nudge pointing at the contact button. Projects sit on a 3D shelf: the active one turns out to show its cover, and opening it grows a sheet of paper into a detail page.

## How it works

- **Handwriting:** my name is drawn on a canvas from single-stroke cursive paths. It's smoothed with Catmull-Rom curves and filled with a slanted nib, so strokes go thick and thin like a real fountain pen.
- **Scroll writing:** each heading, circle, icon and tick is a "piece" placed on a virtual timeline. Scroll position maps to that timeline, and budgets are scaled so the pen stays on screen.
- **Project shelf:** CSS 3D transforms (`preserve-3d`, `rotateY`) on spine and cover faces, run by a `requestAnimationFrame` spring. Captions swap with the Web Animations API.
- **Detail sheet:** a `clip-path` animation grows from the cover's on-screen rectangle. The screenshot is revealed through an SVG mask of turbulence-displaced circles, so it spreads like ink.
- **Experience timeline:** the pen draws the timeline line and circles each role as you scroll.
- **Rate limiter demo:** the Distributed Rate Limiter's detail page has a working token bucket, fixed window and sliding window you can fire requests at (runs in the browser).
- **Margin notes:** small handwritten notes with arrows write themselves in when their section comes into view.
- **Page flip:** nav links turn the page like a notebook while jumping to a section.
- **Nib sound:** an optional, off-by-default pen-scratch sound made with the Web Audio API.
- **Accessibility:** it respects `prefers-reduced-motion` and supports keyboard navigation on the shelf. Headings stay real text for screen readers.

No frameworks, no build step: plain HTML, CSS and JavaScript.

## Structure

```
index.html        page structure
css/style.css     styles, one block per section
js/main.js        content (top of file) and all behaviour
assets/work/      project screenshots
```

To edit text, projects or skills, change the `MY CONTENT` block at the top of `js/main.js`.

## Run locally

```
python -m http.server 8000
```

Then open http://localhost:8000.

## Projects

- **Distributed Rate Limiter:** Node.js, Redis (atomic Lua), PostgreSQL, React, JWT. [Live](https://rate-limiter-client.onrender.com) · [Code](https://github.com/Ashvin-Shiyani/rate-limiter-project)
- **OpenAML:** Java 21, Spring Boot, PostgreSQL, GitHub Actions. [Code](https://github.com/Ashvin-Shiyani/OpenAML)
- **API Gateway:** Node.js, Express. [Code](https://github.com/Ashvin-Shiyani/api-gateway)
- **BI Platform:** React, Express, FastAPI, PostgreSQL, Docker. [Code](https://github.com/Ashvin-Shiyani/BI-Business-Intelligence--platform)
- **Real-time Chat:** Node.js, Socket.io, SQLite. [Code](https://github.com/Ashvin-Shiyani/realtime-chat)
- **Finance Dashboard:** Python, pandas, SQLite, matplotlib. [Code](https://github.com/Ashvin-Shiyani/Finance-Dashboard)
- **Alien Invasion:** Python, Pygame. [Code](https://github.com/Ashvin-Shiyani/alien-invasion-game)

## Contact

- Email: ashvinshiyani10@icloud.com
- [LinkedIn](https://www.linkedin.com/in/ashvin-shiyani-06a877229/)
- [GitHub](https://github.com/Ashvin-Shiyani)

© 2026 Ashvin Shiyani
