# Web Academy -- React & Bootstrap Website

A responsive educational website built with **React** and **Bootstrap
5**. The project introduces a simple learning-platform layout with a
navigation bar, image carousel, course cards, feedback form, and footer.

> **Project goal:** practise building reusable React components while
> using Bootstrap classes for responsive layout and styling.

------------------------------------------------------------------------

## Table of Contents

1.  [Project Overview](#project-overview)
2.  [Features](#features)
3.  [Technology Stack](#technology-stack)
4.  [Project Structure](#project-structure)
5.  [Getting Started](#getting-started)
6.  [Application Components](#application-components)
7.  [Animations and Visual Effects](#animations-and-visual-effects)
8.  [Bootstrap Setup](#bootstrap-setup)
9.  [Recommended Improvements](#recommended-improvements)
10. [Troubleshooting](#troubleshooting)
11. [Author](#author)

------------------------------------------------------------------------

## Project Overview

**Web Academy** is a small educational website concept for presenting
web-development courses and collecting visitor feedback.

The interface is divided into clear sections:

-   **Header:** brand name, navigation links, dropdown menu, and search
    field.
-   **Home:** a three-slide carousel introducing the developer and
    web-development topics.
-   **Courses:** six course cards covering frontend, backend,
    programming, and design.
-   **Feedback:** a Bootstrap form for collecting visitor details and
    comments.
-   **Footer:** about information, useful links, course names, contact
    details, and social links.

The design uses Bootstrap's responsive grid so that content can adapt to
desktop, tablet, and mobile screen sizes.

## Features

### Responsive navigation

-   Bootstrap navbar with a collapsible mobile menu.
-   Brand name and navigation links.
-   Dropdown menu for additional links.
-   Search input and button.

### Home carousel

-   Three slides with images and captions.
-   Previous and next controls.
-   Slide indicators.
-   Bootstrap carousel transition effect.

### Course cards

The course section contains six learning topics:

  -----------------------------------------------------------------------
  Course                  Category                Main topics
  ----------------------- ----------------------- -----------------------
  React JS Development    Frontend Development    Components, reusable
                                                  UI, interactive
                                                  applications

  HTML & CSS              Web Designing           Page structure,
                                                  styling, responsive
                                                  layouts

  C++ Programming         Programming             Variables, loops,
                                                  functions, OOP

  Node JS Development     Backend Development     Server-side development
                                                  and REST APIs

  JavaScript Programming  Web Programming         Events, arrays,
                                                  objects, DOM, ES6

  Website UI/UX Design    UI/UX Design            Layout, typography,
                                                  colour, usability
  -----------------------------------------------------------------------

Each card includes an image, category badge, title, description, and
call-to-action button. The `h-100` class keeps cards in a row at a
consistent height, while a fixed image height and `object-fit: cover`
keep the image areas uniform.

### Feedback form

-   Email and password fields.
-   Address and city fields.
-   State selection and PIN code.
-   Terms-and-conditions checkbox.
-   Submit and reset buttons.

**Current limitation:** the form is a frontend example. It does not
store or email submissions until a backend or form service is connected.
A password field is not normally required for a feedback form; remove it
unless authentication is genuinely part of the application.

### Footer

-   About the website.
-   Quick navigation links.
-   Course list.
-   Contact information.
-   Social media links.
-   Copyright notice.

Replace the sample contact information and social URLs with real project
details before publishing.

------------------------------------------------------------------------

## Technology Stack

  Technology           Purpose
  -------------------- --------------------------------------------------
  React                Component-based user interface
  JavaScript (ES6+)    Application logic
  Bootstrap 5          Responsive layout and UI components
  HTML5 / JSX          Page structure
  CSS                  Optional custom animation and visual refinements
  Vite (recommended)   Development server and build tooling

The project uses React components, but the layout and most styling are
provided by Bootstrap utility classes and components.

------------------------------------------------------------------------

## Project Structure

A clean project structure makes each section easier to maintain:

``` text
web-academy/
├── public/
│   └── my.png
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Home.jsx
│   │   ├── Cards.jsx
│   │   ├── Feedback.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

Keep the local carousel image `my.png` inside the `public` directory. In
a Vite project, reference it as `/my.png` rather than `./public/my.png`.

------------------------------------------------------------------------

## Getting Started

### 1. Install Node.js

Install a current LTS version of Node.js. Check that Node.js and npm are
available:

``` bash
node -v
npm -v
```

### 2. Create a React project (if you do not already have one)

``` bash
npm create vite@latest web-academy -- --template react
cd web-academy
npm install
```

### 3. Install Bootstrap

``` bash
npm install bootstrap
```

### 4. Import Bootstrap

In `src/main.jsx`, import Bootstrap CSS and JavaScript once:

``` jsx
import React from "react";
import ReactDOM from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import App from "./App.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

The Bootstrap bundle includes the JavaScript required by the navbar
collapse, dropdown, and carousel data attributes.

### 5. Add the components

Create the component files in `src/components/` and place the
corresponding component code in each file. Each file should have one
default export.

### 6. Compose the application

Example `src/App.jsx`:

``` jsx
import Header from "./components/Header";
import Home from "./components/Home";
import Cards from "./components/Cards";
import Feedback from "./components/Feedback";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Header />
      <main>
        <Home />
        <Cards />
        <Feedback />
      </main>
      <Footer />
    </>
  );
}

export default App;
```

### 7. Start the development server

``` bash
npm run dev
```

Open the local URL printed in the terminal (usually
`http://localhost:5173`).

### 8. Create a production build

``` bash
npm run build
```

Vite writes the production-ready files to the `dist/` directory.

------------------------------------------------------------------------

## Application Components

### `Header.jsx`

The header uses Bootstrap's `navbar`, `navbar-expand-lg`,
`navbar-toggler`, `collapse`, and `dropdown` classes. Ensure the
toggler's `data-bs-target` matches the `id` of the collapsible
navigation element.

For a React project, remove unused imports such as `useRef` and
`useState` if the component does not use them. Use meaningful link
labels such as **GitHub** instead of a generic **Link**.

### `Home.jsx`

The home page uses the Bootstrap carousel. Important carousel
requirements:

-   One carousel item must have the `active` class when the page first
    loads.
-   Each indicator's `data-bs-slide-to` value must match its slide
    index.
-   The carousel ID in `data-bs-target` must match the carousel
    container ID.
-   Use an image path such as `/my.png` for a file in Vite's `public/`
    folder.

### `Cards.jsx`

The course section uses Bootstrap's grid:

``` jsx
<div className="row row-cols-1 row-cols-md-3 g-4">
  <div className="col">
    <div className="card h-100 shadow-sm">
      {/* Card content */}
    </div>
  </div>
</div>
```

For consistent image dimensions:

``` jsx
<img
  src="YOUR_IMAGE_URL"
  className="card-img-top"
  alt="Course topic"
  style={{ height: "220px", objectFit: "cover" }}
/>
```

Use descriptive `alt` text for accessibility. Check that external image
URLs continue to work, or download properly licensed images and store
them in `public/images/`.

### `Feedback.jsx`

Use `htmlFor` on React labels rather than the HTML attribute `for`:

``` jsx
<label htmlFor="email" className="form-label">
  Email
</label>
<input
  type="email"
  className="form-control"
  id="email"
  placeholder="Enter your email"
/>
```

Keep every input's `id` unique. Add `required` to fields that must be
completed. A real feedback form should normally ask for a name, email,
rating, and feedback message rather than a password.

### `Footer.jsx`

The footer uses Bootstrap background, text, grid, spacing, and link
utility classes. Check that every footer link points to a valid page or
external destination. The example phone number and email address are
placeholders.

------------------------------------------------------------------------

## Animations and Visual Effects

Bootstrap already provides useful interactive transitions for components
such as the carousel, dropdown, and collapsible navbar. The carousel
slides automatically only if a suitable interval or configuration is
provided; the default markup can also be controlled manually with the
previous and next buttons.

For additional polish, optional custom CSS can add subtle hover and
entrance effects. These effects do not replace Bootstrap's layout
system.

Create `src/animations.css`:

``` css
/* Smooth scrolling for in-page navigation */
html {
  scroll-behavior: smooth;
}

/* Subtle lift when hovering over a course card */
.card {
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.card:hover {
  transform: translateY(-6px);
  box-shadow: 0 0.75rem 1.5rem rgba(0, 0, 0, 0.12);
}

/* Gentle image zoom inside a card */
.card-img-top {
  transition: transform 0.35s ease;
}

.card:hover .card-img-top {
  transform: scale(1.03);
}

/* Respect visitors who prefer reduced motion */
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

Import the optional file once in `main.jsx`, after the Bootstrap
imports:

``` jsx
import "./animations.css";
```

**Important:** the card image zoom can be clipped by the card boundary.
If you use this effect, add `overflow-hidden` to the card element:

``` jsx
<div className="card h-100 shadow-sm overflow-hidden">
```

Keep animations short and subtle. Avoid excessive movement, flashing
effects, or animations that make text difficult to read. The
reduced-motion rule helps accommodate users who have requested less
motion in their device settings.

------------------------------------------------------------------------

## Bootstrap Setup

Useful Bootstrap classes used throughout the project:

  Class                             Usage
  --------------------------------- ----------------------------------
  `container` / `container-fluid`   Page width and horizontal layout
  `row` / `col-md-*`                Responsive grid
  `g-3` / `g-4`                     Grid gutters
  `mt-*` / `mb-*` / `p-*`           Spacing
  `navbar`                          Navigation bar
  `carousel`                        Image slider
  `card`                            Course content panel
  `badge`                           Course category label
  `form-control`                    Text and email inputs
  `form-select`                     Dropdown selection
  `btn btn-primary`                 Primary action button
  `bg-dark` / `text-white`          Footer appearance
  `shadow-sm`                       Subtle shadow
  `h-100`                           Full available height

Refer to the [Bootstrap
documentation](https://getbootstrap.com/docs/5.3/) for complete class
references and component options.

------------------------------------------------------------------------

## Recommended Improvements

The current project is a frontend learning project. The following
improvements can make it more complete:

1.  **Functional navigation:** connect the navbar links to real sections
    or add React Router for separate pages.
2.  **Working search:** implement course filtering instead of leaving
    the search form as a visual example.
3.  **Feedback validation:** validate required fields and display a
    clear success or error message.
4.  **Data handling:** connect the feedback form to a secure backend or
    trusted form service.
5.  **Course details:** make each Read More link open a course detail
    page.
6.  **Accessibility:** use meaningful image descriptions, visible focus
    states, and clear form labels.
7.  **Image reliability:** use locally stored, licensed images where
    possible instead of temporary thumbnail URLs.
8.  **Responsive testing:** check the page at mobile, tablet, laptop,
    and wide desktop widths.

### Before publishing

-   Replace sample contact details.
-   Verify every navigation and social media link.
-   Confirm all images load.
-   Test the mobile navbar, dropdown, and carousel.
-   Test the feedback form and explain clearly what happens after
    submission.
-   Run `npm run build` and resolve any build errors.

------------------------------------------------------------------------

## Troubleshooting

  ---------------------------------------------------------------------------------
  Problem                             Possible fix
  ----------------------------------- ---------------------------------------------
  Navbar toggle does not open         Import
                                      `bootstrap/dist/js/bootstrap.bundle.min.js`

  Dropdown does not open              Check that Bootstrap's JavaScript bundle is
                                      imported

  Carousel controls do not work       Check the carousel ID and `data-bs-target`
                                      values

  Local image does not display        For Vite `public/my.png`, use `/my.png`

  JSX label warning                   Replace `for` with `htmlFor`

  Cards have different heights        Add `h-100` to each card

  Card images have different sizes    Apply the same image height and
                                      `object-fit: cover`

  Feedback form does not save data    Connect it to a backend or form service
  ---------------------------------------------------------------------------------

------------------------------------------------------------------------

## Author

**Harshit Kunjadiya**

-   GitHub:
    [harshit-kunjadiya-07](https://github.com/harshit-kunjadiya-07)
-   Project: Web Academy -- React & Bootstrap Website

------------------------------------------------------------------------

## License

This project is intended for learning and demonstration. Before
redistributing or publishing images, fonts, or other third-party assets,
check and follow their respective licences.

# project image

![Project Image](./output/1.png)
![Project Image](./output/2.png)
![Project Image](./output/3.png)

# Project Video

[ project Video](https://drive.google.com/file/d/1KAWaE40pKeW0lqGI3wytSuWK5K3m1rtE/view?usp=sharing)