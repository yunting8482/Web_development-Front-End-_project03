# Weather Forecast App

**Author(s):** [Write your name here]

---

## Project plan

### Project idea

A weather web application where the user types in a city and instantly sees the current weather and a temperature chart for the coming hours. The data comes live from the OpenWeatherMap API. The app is intended for anyone who wants a quick, visual overview of the weather in their city.

### Planned features

* Search the weather by city name (button click or Enter key)
* Show the current weather (temperature, description, city and country) in a card whose border colour changes with the temperature
* Draw a temperature forecast chart that the user can switch between line, bar and pie
* Show friendly error and warning pop-ups when the input is empty or the data cannot be fetched

### Wireframe / sketch

[Add an image of your wireframe here, for example: `![Wireframe](images/wireframe.png)`]

---

## Web links

* Published application: [Add your GitHub Pages URL here](https://yourusername.github.io/your-repository/)
* GitHub repository: [Add your repository URL here](https://github.com/yourusername/your-repository)
* Project video presentation: [Add your video URL here](https://example.com/)

---

## About the application

Weather Forecast App is a web application that fetches live weather data from the OpenWeatherMap API and presents it visually. The user enters a city name and the app shows the current weather and a temperature chart for the next forecast steps (3-hour intervals). The user can change the chart type without making a new request. The page loads the weather for Helsinki automatically when it opens.

Main features:

* Current weather card with temperature, description and a colour hint (blue at 0 °C or below, orange at 20 °C or above)
* Temperature chart (line, bar or pie) drawn with Chart.js
* Two API requests sent at the same time for faster loading
* Input validation, a loading state on the button, and error handling with pop-ups
* Animated weather card and a short "cloud crew" message when searching

---

## Technologies

* **HTML** – page structure (input, button, dropdown, weather card and canvas)
* **CSS** – styling and layout (flexbox controls, weather card, temperature colours)
* **JavaScript** – functionality, DOM scripting, input validation, asynchronous code (`async/await`, `Promise.all`) and error handling
* **jQuery** – selecting and updating page elements and handling events
* **Axios** – sending the AJAX requests to the OpenWeatherMap API
* **Chart.js** – drawing the temperature charts
* **SweetAlert2** – pop-up messages for warnings and errors
* **Animate.css** – fade-in animation for the weather card
* **OpenWeatherMap API** – source of the current weather and forecast data

---

## How to use the application

1. Open the published application using the link above.
2. The weather for Helsinki is shown automatically. To search another city, type its name in the **City** field.
3. Click **Get weather** or press **Enter**.
4. Read the current weather in the card and the temperatures in the chart.
5. Use the **Chart type** dropdown to switch between line, bar and pie charts.
6. If the city name is empty or does not exist, a pop-up message explains the problem.

---

## Running the application locally

1. Clone or download this repository to your computer.
2. Open the project folder.
3. Get a free API key from [OpenWeatherMap](https://openweathermap.org/api) and replace `YOUR_API_KEY_HERE` in `script.js` with your own key. (A new key can take some time to activate.)
4. Open `index.html` in a web browser. An internet connection is needed for the API and the libraries.

---

## Screenshots

[Add at least one screenshot of your working application here, for example: `![Screenshot](images/screenshot.png)`]

---

## Known issues / limitations

* The API key is stored in the frontend code, so it is visible to anyone who opens the browser developer tools. A real application should hide it behind a backend server.
* The chart shows the next 12 forecast entries (3-hour steps), which is about 36 hours.
* The pie chart is not well suited for temperatures, especially below-zero values.
* The times in the chart labels come from the API as UTC and are not converted to the city's local time.
* The app needs an internet connection and a valid, activated API key.

---

## Division of work

*Complete this section only if you worked in a pair. Otherwise delete it.*

* Author 1: ...
* Author 2: ...

---

## Self-assessment and learning reflection

*Write this part in your own words.*

* **What did I succeed in?** [...]
* **What was challenging?** [...]
* **What would I improve if I had more time?** [...]
* **What did I learn about HTML, CSS, JavaScript and DOM scripting?** [...]
* **What remained unclear or what would I like to learn more about?** [...]
* **My self-assessed project grade:** [xx]/10 points

---

## Sources and acknowledgements

* [OpenWeatherMap API documentation](https://openweathermap.org/api)
* [Chart.js documentation](https://www.chartjs.org/docs/)
* [Axios documentation](https://axios-http.com/docs/intro)
* [jQuery documentation](https://api.jquery.com/)
* [SweetAlert2](https://sweetalert2.github.io/)
* [Animate.css](https://animate.style/)
* AI tool used: Claude (Anthropic)
  * How the tool was used: [Adjust to what is true for you, for example: to review my code, explain how the libraries and functions work, suggest improvements, and help prepare my presentation script and this README.]

---

## License

This project is licensed under the MIT License.

More information about adding a license to a GitHub repository:
https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/adding-a-license-to-a-repositoryory
