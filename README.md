# Dhonu Admin Dashboard (Frontend Clone)

A frontend clone of the **Dhonu** admin dashboard by Coderthemes, built with HTML, CSS and vanilla JavaScript. I made it as a task during my onsite internship at **Content Arcade**.

> **Note:** This is a UI clone made for learning and practice. The original design belongs to Coderthemes. It is frontend only: there is no backend or database, and all data shown is sample data.
**Original design:** [Dhonu Admin Template by Coderthemes](https://themes.coderthemes.com/dhonu/layouts/index-modern.html)
>**my live Demo:** https://farhankhann56.github.io/dhonu-dashboard-clone/pages/Dashboard.html
## Features

- One main layout (sidebar, navbar, footer) with pages loaded into the center content area without a full reload
- Responsive layout for desktop and mobile
- Light and dark mode
- Collapsible sidebar with dropdown menus
- Charts and a US sales map on the dashboard

## Pages

| Section | Pages |
|---|---|
| Main | Dashboard |
| Email | Inbox, Details, Compose |
| Apps | Team Board, Chat, Calendar, Outlook View, Issue Tracker, Manage Apps |
| Invoice | Invoices, Single Invoice, New Invoice |
| Custom | FAQ, Pricing |
| Authentication | Sign In, Sign Up, Reset Password, Two Factor, Lock Screen, Login with PIN, Delete Account |
| Error | 400, 404, Maintenance |

Some sidebar items (for example Base UI, Charts and Forms) are placeholders and do not open a page.

## Built With

- HTML5, CSS3 (Flexbox and Grid)
- JavaScript (ES6)
- [Chart.js](https://www.chartjs.org/) for charts
- [D3.js](https://d3js.org/) and [TopoJSON](https://github.com/topojson/topojson) for the map
- [Font Awesome](https://fontawesome.com/) and [Remix Icon](https://remixicon.com/) for icons

## Run Locally

Pages are loaded with `fetch`, so the project needs a local server. Opening the HTML file directly will not work.

1. Clone or download this repository.
2. Open the folder in VS Code.
3. Right-click `index.html` and choose **Open with Live Server**.

An internet connection is needed for the libraries loaded from CDNs.

## Folder Structure

```
├── index.html      # Entry point, redirects to the dashboard
├── pages/          # Dashboard layout and all pages
├── scripts/        # JavaScript files
├── styles/         # CSS files
└── images/         # Images and logos
```
