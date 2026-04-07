# IP Address Tracker Web Application

## Overview

The IP Address Tracker is a simple web application that allows users to enter an IP address and retrieve location and network information using a public IP tracking API.

This project demonstrates working with REST APIs, form handling, server-side rendering, and Express.js.

---

## Features

* Enter any IP address
* Fetch real-time IP location data
* Display country, region, city, timezone, and IP information
* Server-side rendering using EJS
* Error handling for invalid IP addresses

---

## Technologies Used

* Node.js
* Express.js
* EJS (Embedded JavaScript Templates)
* Axios
* HTML
* CSS

---

## Project Structure

```
project-folder
│
├── index.js
├── package.json
│
├── views
│   └── index.ejs
│
└── public
    └── styles.css
```

---

## Installation

1. Clone the repository

```
git clone https://github.com/yourusername/ip-tracker.git
```

2. Navigate to project folder

```
cd ip-tracker
```

3. Install dependencies

```
npm install
```

---

## Dependencies

Install required packages:

```
npm install express ejs axios body-parser
```

---

## How It Works

1. User enters an IP address in the form
2. Form sends POST request to server
3. Server calls public IP API
4. Server receives response
5. Data is rendered on the page using EJS

---

## API Used

IP Geolocation API

```
http://ip-api.com
```

Example Endpoint:

```
http://ip-api.com/json/{ip_address}
```

---

## Example Output

* IP Address
* Country
* Region
* City
* Zip Code
* Timezone

---

## Future Improvements

* Add map display
* Add loading animation
* Add automatic IP detection
* Improve UI design
* Add search history

---

## Learning Objectives

This project helped practice:

* REST API integration
* Express routing
* Form handling
* Server-side rendering
* Async/Await
* Error handling

---

## Author

Siphosethu Nzama

---

## License

This project is open-source and available for learning purposes.
