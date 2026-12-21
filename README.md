# Superior City Services — website

A modern, responsive marketing site for **Superior City Services Ltd.** (SCS), built around the company's real service mix, history and contact details.

## Open it

Open [`index.html`](index.html) in a browser. No build step or install is needed.

For a local preview server, run this from the project folder:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Pages

| Page | What it covers |
| --- | --- |
| [`index.html`](index.html) | Home: hero, company snapshot, services, fleet, about teaser, process and quote prompts |
| [`services.html`](services.html) | Six service lines in detail, with jump navigation and service-specific quote links |
| [`about.html`](about.html) | History since 1963, milestones, values and field photos |
| [`contact.html`](contact.html) | Quote request form, contact details, stylised location map and FAQ |

## Included

- Responsive layouts for desktop, tablet and mobile
- Mobile navigation with keyboard support and focus trapping
- Locally hosted Barlow Condensed and Manrope webfonts
- Local, optimised company photos — no third-party image hotlinks
- Scroll reveals that respect `prefers-reduced-motion`
- Accessible FAQ accordion using native `<details>` / `<summary>`
- Quote form with custom validation, service pre-selection from links, and a ready-to-send email review step
- Semantic HTML, skip link, landmarks, visible focus styles and descriptive alt text

## How the quote form works

The site is fully static and does not send data to a server.

When a valid quote request is submitted, the page builds a pre-filled email to `info@scsgroup.ca` and shows a review state. The visitor clicks **Open email app**, checks the message and sends it from their own email client. If they do not have an email app configured, the page provides the phone number and email address as fallbacks.

To switch to a server-backed form later, replace the `submit` handler in [`assets/js/main.js`](assets/js/main.js) with a `fetch()` request to your form endpoint.

## Project structure

```text
.
├── index.html
├── services.html
├── about.html
├── contact.html
├── README.md
├── hello.html                  (from an earlier task; untouched)
├── preview/
│   ├── home-desktop.jpg
│   └── home-mobile.jpg
└── assets/
    ├── css/
    │   ├── styles.css          (tokens, shared components, home, header/footer)
    │   └── pages.css           (inner pages and contact form)
    ├── js/
    │   └── main.js             (navigation, reveals, form)
    ├── fonts/                  (self-hosted woff2 files)
    └── images/                 (optimised photos + favicon)
```

## Editing basics

- **Brand colours, spacing and type:** edit the custom properties at the top of [`assets/css/styles.css`](assets/css/styles.css). The main palette is ink `#0b1319`, red `#d7262d`, warm paper `#f3f0e9` and amber `#f2aa2d`.
- **Page content:** each page is plain HTML. Shared header and footer markup is repeated per page so the site works without a framework or build tool.
- **Quote form fields:** update the form markup in [`contact.html`](contact.html) and the `fieldNames` / validators in [`assets/js/main.js`](assets/js/main.js).
- **Quote recipient:** search for `info@scsgroup.ca` in [`assets/js/main.js`](assets/js/main.js) and update the `mailto` target if needed.
- **Photos:** replace the matching file in `assets/images/`; keep the existing aspect ratios where possible.

## Content and asset notes

- Company facts, service descriptions, phone numbers, address and photos are based on the public [Superior City Services website](http://www.scsgroup.ca/) at the time this concept was created. Confirm details with SCS before publishing.
- The site is a redesign concept and is not an official release from Superior City Services Ltd.
- Barlow Condensed and Manrope are open-source Google Fonts (SIL Open Font License) and are self-hosted here.
