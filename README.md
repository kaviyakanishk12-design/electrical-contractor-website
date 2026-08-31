# Interior Electrical Contractor Website

A multi-page responsive business website built for an interior electrical contracting company, featuring a filterable project gallery, animated UI details, and a validated contact form. Built as part of my internship.

**[Live Demo](#)** · Replace this with your deployed link (Netlify/Vercel)

## Pages

- **Home** — landing page with hero section and service highlights
- **About** — company story, stats, and team introduction
- **Services** — detailed breakdown of wiring, switchboards, lighting, automation, and safety audit services with spec tables
- **Portfolio** — filterable image gallery with lightbox viewer and an embedded site video
- **Contact** — quote request form with client-side validation, FAQ accordion, and embedded map

## Features

- Fully responsive multi-page layout with a shared header/footer across all pages
- Filterable portfolio gallery (by category) with a custom lightbox for viewing images full-size
- FAQ accordion with smooth expand/collapse animation
- Contact form with client-side validation (required fields, email format, phone format) and a success message on submit
- Scroll-triggered reveal animations using the Intersection Observer API
- Animated SVG "circuit" decoration with a moving pulse effect
- Interactive light switch toggle demo
- Mobile-friendly collapsible navigation with a dropdown services menu

## Tech Stack

- HTML (semantic markup across 5 pages)
- CSS (custom properties, responsive grid/flexbox layouts)
- Vanilla JavaScript (Intersection Observer, DOM manipulation, form validation, event handling)

## Project Structure
electrical-contractor-website/
├── index.html # Home page
├── about.html # About / team page
├── services.html # Services breakdown with spec tables
├── gallery.html # Portfolio gallery + lightbox + video
├── contact.html # Quote form + FAQ + map
├── styles.css # Shared styling for all pages
└── script.js # Shared JavaScript: nav, gallery, accordion, form, animations

## Running Locally

No build step or dependencies needed.

```bash
git clone https://github.com/kaviyakanishk12-design/electrical-contractor-website.git
cd electrical-contractor-website
```

Then open `index.html` in your browser to explore the site.

## What I Learned / Built

- Structuring and maintaining a consistent layout (header, nav, footer) across multiple linked HTML pages
- Building an image gallery with category filtering and a custom lightbox from scratch in vanilla JavaScript
- Writing client-side form validation without a library, including regex checks for email and phone formats
- Using the Intersection Observer API to trigger scroll animations efficiently
- Coordinating an SVG-based decorative animation using `requestAnimationFrame`

## Note

This is a training/practice project completed during an internship. The business name, contact details, and license number shown are placeholders, not a real company.

## License

MIT
