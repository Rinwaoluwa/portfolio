# Peter Odejobi: portfolio

The personal site of **Peter A. Odejobi**, Senior Software Developer. I have 5+ years building fast, accessible React, Next.js and TypeScript applications, and I am relocating to Canada.

The site itself is plain HTML, CSS and JavaScript. It has no framework, no dependencies, no build step and no third-party requests.

Live at [rinwaoluwa.github.io/portfolio](https://rinwaoluwa.github.io/portfolio/).

## Pages

| Page | File | What is on it |
| :--- | :--- | :--- |
| Home | `index.html` | Type-specimen preloader, curtain hero, inline word previews, a scroll-driven ring of work cards, a pitch with a button to book a call, and how I work |
| About | `about.html` | What the résumé leaves out (a hackathon win, team training, public speaking), a button to book a call, a short career timeline and education |
| Work | `projects.html` | Eight pieces of work from Openspace Finance, First Bank and Consistent Trust Microfinance Bank, plus live product screenshots and this site as a side project |
| Contact | `contact.html` | Direct contact details and a validated form |
| Task planner | `planner.html` | A small demo: add, complete and delete tasks, saved in the browser |

## How it is built

| Technology | Used for |
| :--- | :--- |
| HTML5 | Semantic structure: `main`, `section`, `article`, `header`, `footer`, definition lists, form inputs |
| CSS3 | Custom properties, Flexbox, Grid, `clamp()` type scale, 3D transforms, `@keyframes`, backdrop filters, film grain |
| JavaScript (ES6+) | DOM updates, `IntersectionObserver` reveals, one `requestAnimationFrame` loop for all scroll-driven motion that stops when nothing is moving, pointer tracking, `localStorage` |
| Fonts | Inter and IBM Plex Mono, self-hosted as a Latin subset and preloaded, with a metric-matched fallback so text does not shift when they arrive |
| SVG | The work-card artwork, drawn as text and shapes |

Notes on a few parts:

- **Work cards.** The cards peel out of the inline thumbnails in the text, drop into a pile, then spread into a ring as the section scrolls. Positions are computed each frame from scroll progress, so the animation can be scrubbed in both directions.
- **Contact form.** There is no server behind the site. The form validates name, email, an optional phone number and the message, then opens the visitor's email app with the message filled in.
- **Task planner.** Tasks are kept in an array, saved to `localStorage` under a namespaced key, and the remaining count is announced through an `aria-live` region. Keyboard focus stays on the task you just ticked or moves to the next one after a delete.
- **Animation loop.** Scroll, pointer and key events wake the loop for two seconds, long enough for the easing to settle. After that it stops, so an idle page uses no CPU.

## Structure

```text
portfolio/
├── index.html      # Home
├── about.html      # About: hackathon, training, speaking, career timeline
├── projects.html   # Work
├── contact.html    # Contact details and form
├── planner.html    # Task planner demo
├── style.css       # All styles
├── script.js       # Task planner and contact form
├── motion.js       # Preloader, menu, cursor, word previews, work cards, scroll effects
├── fonts/          # Inter and IBM Plex Mono (SIL Open Font License), Latin subset
└── images/
    ├── profile.jpg
    ├── work-*.svg  # Artwork for the eight work cards
    ├── side-site.svg   # Artwork for the side project
    ├── product-*.jpg, logo-*   # Employers' public product images and logos
    ├── call.svg    # Artwork for the book-a-call card
    ├── hackathon.jpg   # Prize photo on the About page
    ├── og.jpg      # Preview image for shared links
    └── favicon-32.png, favicon-192.png, apple-touch-icon.png   # Tab and home-screen icons
```

## Run it locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# or
npx serve .
```

Then visit `http://localhost:8000`.

## Accessibility

- **Reduced motion.** With `prefers-reduced-motion: reduce`, the preloader is skipped and the scroll-driven sections render as static layouts.
- **Responsive.** Layouts scale from 320px phones to wide desktop screens.
- **Screen readers.** Decorative layers are hidden with `aria-hidden`, the menu button reports `aria-expanded`, form fields report `aria-invalid`, and status messages use `aria-live`.
- **Keyboard.** A skip link is the first stop, focus rings are visible, the menu closes with Escape and returns focus to its button, the page behind the open menu cannot take focus, and the first invalid form field receives focus.
- **Without JavaScript.** Every page still shows its content: the preloader and the card ring are switched off, and the contact form falls back to a plain `mailto:` form.

## Contact

- Email: [peterodejobi9@gmail.com](mailto:peterodejobi9@gmail.com)
- LinkedIn: [linkedin.com/in/peterodejobi](https://linkedin.com/in/peterodejobi)
- GitHub: [github.com/Rinwaoluwa](https://github.com/Rinwaoluwa)
