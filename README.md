Weather Dashboard

A responsive Weather Dashboard built using HTML, CSS, and Vanilla JavaScript that fetches and displays real-time weather information using the OpenWeatherMap REST API.

Features

* Search weather by city name
* Real-time weather data
* Current temperature
* Feels like temperature
* Weather condition and description
* Humidity information
* Wind speed
* Atmospheric pressure
* Visibility information
* Sunrise and sunset times
* Dynamic weather icons
* Loading indicator while fetching data
* Error handling for invalid city names and network failures
* Responsive design for mobile, tablet, and desktop devices

Technologies Used

* HTML5
* CSS3
* JavaScript (ES6)
* Fetch API
* Async/Await
* OpenWeatherMap REST API

Project Structure

THIRANEX_TASK4_WEATHER_DASHBOARD
│
├── README.md
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── config.js
│   └── app.js
│
└── assets/

Configuration

This project uses an API key from OpenWeatherMap.

Create or update the file:

js/config.js

Add your API key:

const API_KEY = "YOUR_OPENWEATHER_API_KEY";

Example:

const API_KEY = "1234567890abcdef1234567890abcdef";

You can get a free API key from:

https://openweathermap.org/api

How to Run

1. Clone the repository:

git clone https://github.com/YOUR_USERNAME/THIRANEX_TASK4_WEATHER_DASHBOARD.git

2. Open the project folder.
3. Add your OpenWeatherMap API key to:

js/config.js

4. Open index.html in your browser or use Live Server in VS Code.
5. Enter a city name and click Search.

Learning Outcomes

This project demonstrates:

* Asynchronous JavaScript programming
* REST API integration
* Fetch API usage
* Async/Await syntax
* JSON parsing
* Dynamic DOM manipulation
* Event handling
* Error handling
* Responsive web design

Expected Outcome Achieved

* Fetches real-time weather data from a REST API.
* Dynamically updates the UI based on API responses.
* Handles errors gracefully.
* Supports multiple screen sizes.
* Demonstrates modern JavaScript development practices.

Author

Mateenkhan Biradar

Computer Science Engineering Student

Areas of Interest:

* Software Development
* Cybersecurity
* Mathematics
* Problem Solving