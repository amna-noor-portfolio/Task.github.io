# PROFILEX — React Components & Props

A complete React assignment for **W7 · S14: React Components & Props**.

## Assignment requirements covered
- React application setup using Create React App.
- Functional React components and JSX.
- Reusable `ProfileCard` component rendered three times with different props.
- Reusable `Button` component with text, colour, variant and event-handler props.
- Reusable `ProductCard` component rendered from an array of product objects.
- Dynamic rendering with JavaScript `.map()` and stable React `key` props.
- Interactive behaviour using `useState`.
- `useEffect` cleanup and `useRef` timer example.
- Responsive layout and accessible labels/status messages.

## Project structure
```text
PROFILEX-REACT-ASSIGNMENT/
├── public/
│   ├── index.html
│   └── assets/
├── src/
│   ├── components/
│   │   ├── Button.js
│   │   ├── ProductCard.js
│   │   └── ProfileCard.js
│   ├── App.js
│   ├── App.css
│   ├── index.css
│   └── index.js
├── package.json
└── README.md
```

## Run the project (Windows)
1. Extract the ZIP file.
2. Open the **inner** `PROFILEX-REACT-ASSIGNMENT` folder in VS Code — the folder that contains `package.json`.
3. In VS Code, choose **Terminal → New Terminal**.
4. If PowerShell blocks `npm.ps1`, open the terminal dropdown and select **Command Prompt (CMD)**.
5. Run:
   ```bash
   npm install
   npm start
   ```
6. Open `http://localhost:3000` in your browser.

## Create a production build
Run this in the same folder:
```bash
npm run build
```
Create React App generates a `build` folder. Upload that folder to a static hosting service such as Netlify to publish the website.

## Presentation quick guide
- **React:** a JavaScript library for building user interfaces.
- **Component:** a reusable piece of UI. This project has `ProfileCard`, `Button`, and `ProductCard`.
- **JSX:** HTML-like syntax written inside JavaScript to describe the UI.
- **Props:** read-only inputs passed from a parent component to a child component.
- **State:** data that can change and cause React to update the screen. This project uses `useState` for the collection, click counter, toast and form feedback.
- **useEffect:** runs side-effect logic; here it cleans up the toast timer when the component unmounts.
- **useRef:** stores the timer ID without causing a re-render.

## Demo sequence
1. Scroll to **Profiles** and point out the same ProfileCard component displaying three different people.
2. Scroll to **Buttons**, click different button styles and show the interaction counter.
3. Scroll to **Products**, add an item and show the collection count and item chip.
4. Clear the collection and show the reset notification.
5. Submit the demo form to show React state feedback.
6. Resize the browser to demonstrate the responsive mobile navigation and card layout.

All profile portraits and product illustrations are local SVG assets in `public/assets`, so the core visuals do not depend on external image URLs.
