# 🌤️ Modern Weather App

A fully responsive, beautifully designed Weather Application built with HTML, CSS, and Vanilla JavaScript. Part of a collection of portfolio-ready mini-projects.

## 🚀 Features
- **Real-time Weather Data**: Fetches accurate global weather data utilizing modern web APIs.
- **Dynamic Backgrounds**: The app background visually matches the current weather conditions (e.g., rain blur, snow, sunny gradients).
- **Dark & Light Mode**: User-friendly theme toggle that remembers your preference in `localStorage`.
- **Geocoding Search**: Search for any city worldwide seamlessly.
- **Premium UI**: Designed with glassmorphism effects, crisp typography, and animated SVG weather icons.
- **Responsive Design**: Works perfectly across mobile, tablet, and desktop views with a mobile-first approach.
- **Error Handling**: Graceful error states for invalid city searches or network disconnections.
- **Loading States**: Includes visual feedback (spinner) while fetching data.

## 💻 Technologies Used
- **HTML5**: Semantic web structuring for better accessibility.
- **CSS3**: Vanilla CSS styling featuring CSS Grid/Flexbox, Custom Variables, and responsive media queries.
- **JavaScript (ES6+)**: `async/await`, `fetch()` API calls, and dynamic DOM manipulation.
- **Open-Meteo API**: Extremely fast open-source weather API which requires no key, making it excellent for plug-and-play code sharing.
- **Font Awesome CDN**: Lightweight vector icons for the search and details UI.

## ⚙️ How It Works (Technical Overview)
1. The user enters a city name into the app's search bar.
2. The JavaScript intercepts the form submission and uses `fetch()` to call the **Open-Meteo Geocoding API**, converting a textual city name into geographical coordinates (Latitude & Longitude).
3. These coordinates are instantly chained to another `fetch()` call to the **Open-Meteo Forecast API** to retrieve live metrics.
4. The script logic maps the standardized WMO weather codes (like `71` for snow or `0` for clear) to specific animated SVG icons and CSS background classes.
5. Finally, the UI smoothly updates the DOM to display the latest information.

## 🛠️ How to Run Locally
There's no complex build process! Just raw web tech:
1. Clone this repository or download the source folder.
2. Ensure you have the structure intact in one folder:
   - `index.html`
   - `style.css`
   - `script.js`
3. Double click on `index.html` to open it in your browser.
4. *(Optional but Highly Recommended)* For the best experience, run it using a local development server like VS Code's "Live Server" extension to circumvent strict local CORS policies on some device network paths.

## 📸 Screenshots
*(Placeholder: Developer please insert your project screenshots here. Recommended: Capture one light mode, one dark mode, and a mobile screen layout)*

## 🔮 Future Improvements
- 📅 5-Day forecast panel below details
- 📍 Auto-detect user location automatically using the HTML5 Geolocation API
- ⌨️ Autocomplete dropdown suggestions for city names while typing
