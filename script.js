const apiKey = "48738b0e040f69b5e9136d893df65ef2"; // <-- Add your own API key here
const API_URL = "https://api.openweathermap.org/data/2.5";

let myChart = null; // Global chart reference
let chartData = {}; // Store data and labels for reuse
let city = "Helsinki";
const language = document.documentElement.lang === "en" ? "en" : "fi";

// Pick the English or Finnish text.
const t = (en, fi) => (language === "en" ? en : fi);

async function haeSaa() {
  city = $("#kaupunki").val().trim();

  if (!city) {
    Swal.fire({
      icon: "warning",
      title: t("Enter a city", "Syötä kaupunki"),
      text: t("Type a city name first.", "Kirjoita ensin kaupungin nimi."),
    });
    return;
  }

  // Disable the button while loading.
  const $button = $("#haeSaaPainike");
  $button.prop("disabled", true).text(t("Loading...", "Ladataan..."));

  // Same parameters for both requests.
  const params = { q: city, units: "metric", lang: language, appid: apiKey };

  try {
    // Two AJAX requests with Axios, sent at the same time:
    // the 3-hour forecast and the current weather.
    const [forecastResponse, currentResponse] = await Promise.all([
      axios.get(`${API_URL}/forecast`, { params }),
      axios.get(`${API_URL}/weather`, { params }),
    ]);

    const data = forecastResponse.data.list;

    // Get the temperature and time recorded every three hours.
    const labels = data.slice(0, 12).map((item) => {
      const aika = new Date(item.dt_txt);
      return `${aika.getDate()}.${aika.getHours()}:00`;
    });

    const temperatures = data.slice(0, 12).map((item) => item.main.temp);
    chartData = { labels, temperatures }; // Store the values for reuse.

    // Keep the chart type the user has selected.
    piirraKaavio(labels, temperatures, city, $("#chartType").val());

    naytaNykyinenSaa(currentResponse.data);
  } catch (error) {
    console.error("Error fetching data:", error);
    Swal.fire({
      icon: "error",
      title: t("Could not fetch weather data", "Säädatan hakeminen epäonnistui"),
      text: t(
        "Check the city name or API key.",
        "Tarkista kaupungin nimi tai API-avain."
      ),
    });
  } finally {
    $button.prop("disabled", false).text(t("Get weather", "Hae sää"));
  }
}

// Show the current weather in the card (jQuery + Animate.css).
function naytaNykyinenSaa(weather) {
  const temp = Math.round(weather.main.temp);

  $("#currentCity").text(`${weather.name}, ${weather.sys.country}`);
  $("#currentTemp").text(`${temp} °C`);
  $("#currentDesc").text(weather.weather[0].description);

  // Border colour depends on the temperature.
  $("#currentWeather")
    .toggleClass("cold", temp <= 0)
    .toggleClass("warm", temp >= 20)
    .show();

  animoi("#currentWeather", "fadeInUp");
}

// Play an Animate.css animation. Can be repeated on the same element.
function animoi(selector, effect) {
  const $el = $(selector);
  const className = `animate__animated animate__${effect}`;

  $el.removeClass(className);
  void $el[0].offsetWidth; // Force the browser to restart the animation.
  $el.addClass(className);
}

function piirraKaavio(labels, data, city, type) {
  const ctx = document.getElementById("tempChart").getContext("2d");

  // Destroy the previous chart before creating a new one.
  if (myChart) {
    myChart.destroy();
  }

  // Create a new chart.
  myChart = new Chart(ctx, {
    type: type,
    data: {
      labels: labels,
      datasets: [
        {
          label: `${t("Temperature", "Lämpötila")} (${city}) °C`,
          data: data,
          borderWidth: 2,
          borderColor: "rgb(75, 192, 192)",
          fill: false,
          tension: 0.3,
        },
      ],
    },
    options: {
      scales: {
        y: {
          beginAtZero: false,
        },
      },
    },
  });
}

function paivitaKaavio() {
  // Nothing to redraw before the first fetch.
  if (!chartData.labels) return;

  // Get the selected chart type.
  const type = $("#chartType").val();

  // Redraw the chart with the selected type and previously fetched data.
  piirraKaavio(chartData.labels, chartData.temperatures, city, type);
}

// Run when the page is ready.
$(function () {
  // Button: show the "cloud crew" message, then fetch the weather.
  $("#haeSaaPainike").on("click", function () {
    $("#saaYllatys").stop(true, true).hide().fadeIn(200).delay(1000).fadeOut(400);
    haeSaa();
  });

  // Press Enter in the city field to search.
  $("#kaupunki").on("keydown", function (event) {
    if (event.key === "Enter") {
      $("#haeSaaPainike").trigger("click");
    }
  });

  // Change the chart type.
  $("#chartType").on("change", paivitaKaavio);

  // Load the weather for Helsinki when the page opens.
  haeSaa();
});