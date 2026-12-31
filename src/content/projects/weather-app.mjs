import { BADGES } from "../site.mjs";

export const weatherApp = {
  slug: "weather-app",
  category: "coding",
  href: "/projects/weather-app/",
  title: "Weather App",
  description:
    "Weather App that shows both Celsius and Fahrenheit and communicates temperature through color.",
  badges: [BADGES.js, BADGES.html, BADGES.css],
  cardImage: "weather-app-882x708",
  cardImageAlt: "Weather App",
  moreImage: "weather-app-more-projects-1376x708",
  heroImage: "weather-main-2746x1342",
  heroImageAlt: "Weather app",
  tryApp: null,
  hasYoutube: false,
  hasLightbox: true,

  about: {
    duration: "2019 Jul - Nov (4 months)",
    platforms: [{ label: "Web", href: "https://nadiaidris.github.io/weather-app/" }],
    repos: [
      {
        label: "Clone the repo",
        href: "https://github.com/NadiaIdris/weather-app",
      },
    ],
    role: "Product designer, front-end JavaScript developer",
    contribution: "Weather app is my project and I created everything from scratch",
  },

  sections: [
    {
      type: "multi-media",
      title: "End result",
      items: [
        {
          paragraph:
            "Demo showcasing getting the weather for current location, changing Fahrenheit to Celsius, and viewing hourly weather forecast information in detail.",
          media: "weather-app-features",
          alt: "Weather app features demo",
        },
        {
          paragraph:
            "The colors in the weather app change based on the temperature. The colder the color, the darker the blue color. The warmer the color, the darker the orange.",
          media: "weather-app-locations",
          alt: "Weather app locations demo",
        },
      ],
    },
    {
      type: "bullets",
      title: "Features",
      items: [
        {
          lead: "Temperatures in Celsius and Fahrenheit: ",
          text: "Choose which one is the prominent weather by clicking on the temperature icon.",
        },
        {
          lead: "Color to communicate the temperature: ",
          text: "Background colors of the app change in order to communicate how cold/warm it is. The darker blue the color, the colder the temperature. The darker orange the color, the hotter the temperature.",
        },
        {
          lead: "Hourly ",
          text: "forecast for the first 48 hours with details like wind, humidity, UV index, dew point, and precipitation.",
        },
        { lead: "Daily ", text: "weather overview for 7 days." },
        { lead: "Search ", text: "for any location in the world." },
        {
          lead: "Current location button: ",
          text: "Get weather for your current location in one click.",
        },
      ],
    },
    {
      type: "bullets",
      title: "Technologies",
      items: [
        {
          lead: "Code: ",
          text: "JavaScript (ES6, asynchronous programming), HTML, CSS.",
        },
        { lead: "Tools: ", text: "Webpack, Babel" },
        {
          html: '<strong>APIs: </strong><a href="https://darksky.net/dev" target="_blank" rel="noopener noreferrer" class="platform-link">Dark Sky API</a> for the weather data and <a href="https://community.algolia.com/places/documentation.html#license" target="_blank" rel="noopener noreferrer" class="platform-link">Algolia Places API</a> to be able to search for a location.',
        },
        {
          html: '<strong>Server: </strong>In order to get around the CORS issue with Dark Sky API, I used Heroku Proxy server, <a href="https://github.com/gcollazo/easy-cors-proxy" target="_blank" rel="noopener noreferrer" class="platform-link">easy-cors-proxy</a>.',
        },
        { lead: "Hosting: ", text: "GitHub Pages." },
      ],
    },
  ],
};
