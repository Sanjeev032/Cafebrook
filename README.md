# The Daily Cup

A responsive, single-page sample café website built with plain HTML, CSS, and JavaScript.

The project demonstrates a complete café landing experience: an animated entry sequence, a video hero, featured menu items, category filtering, a brand story, visit details, and sample reviews. All café identity and review/address information shown in the active page is fictional sample data.

## Live features

- Full-screen coffee-bean entry animation followed by the main landing page
- Looping coffee-pouring MP4 on the home hero
- Responsive desktop and mobile layout
- Sticky navigation with active-section highlighting
- Smooth in-page navigation
- Scroll reveal effects
- Filterable menu categories
- Featured drinks/food cards
- Sample café story and visit/review sections
- Local image and video assets for reliable previewing

## Technology

- HTML5
- CSS3
- JavaScript (ES modules)
- Native browser video support
- Python's built-in static HTTP server for local preview

No JavaScript framework or package installation is required.

## Project structure

```text
.
├── index.html                  # Main website markup
├── styles.css                  # Responsive visual styling
├── script.js                   # Entry timing, navigation, reveals, and menu filters
├── assets/
│   ├── coffee-entry.mp4        # Coffee-bean entry animation
│   ├── coffee-pouring.mp4      # Landing-page hero video
│   ├── attached/
│   │   └── cafe-aesthetic.jpg  # Attached cafe interior image
│   └── stock/
│       ├── cafe.jpg
│       ├── coffee-pie.jpg
│       ├── iced-coffee.jpg
│       └── mocktail.jpg
├── .gitignore
└── README.md
```

## Run locally

From the project directory:

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

Then open:

```text
http://127.0.0.1:4173/
```

If port `4173` is already in use, choose another port:

```powershell
python -m http.server 8080 --bind 127.0.0.1
```

## Entry animation timing

The entry animation is controlled in `script.js`.

- `entryVideo.playbackRate` controls playback speed.
- `setTimeout(closeEntry, 2200)` is the fallback closing time in milliseconds.
- The overlay closes when the accelerated video ends or fails.

For example, `playbackRate = 3` plays the bean video at 3× speed, and the 2.2-second timeout prevents the landing sequence from remaining open indefinitely.

## Customization

### Change the café name

Update visible text in `index.html`, including:

- the document title
- entry branding
- header and footer branding
- hero copy
- story and visit sections

### Change menu items and prices

Menu items are article elements in the `#menu` section of `index.html`. Each item may use a `data-category` value:

- `espresso`
- `filter`
- `pastry`

Use `₹` for Indian Rupee values. Update prices as plain text inside each item's `<strong>` element.

### Change images

Place replacement images in `assets/stock` or `assets/attached`, then update the corresponding `src` in `index.html`.

The stock photos are sample/illustrative assets. Confirm the applicable source license and attribution requirements before production use.

### Change videos

Replace `assets/coffee-entry.mp4` for the opening sequence and `assets/coffee-pouring.mp4` for the looping hero. Browser support and encoding may vary, so MP4/H.264 is recommended for broad compatibility.

## Deployment

This static project can be deployed to GitHub Pages or any static host.

For GitHub Pages:

1. Push changes to the repository's `main` branch.
2. Open the repository **Settings**.
3. Open **Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose `main` and the `/ (root)` folder.
6. Save and use the generated Pages URL.

Because the project uses relative asset paths, it should work from a GitHub Pages project subdirectory as well as a custom domain.

## Browser considerations

- Autoplay videos are muted and use `playsinline` for broad browser/mobile behavior.
- Browsers may block autoplay in some contexts, especially for embedded or restricted environments.
- A timeout fallback closes the entry overlay if the opening video cannot play.
- `prefers-reduced-motion` can be added for reduced-motion accessibility.

## Asset and content notes

- `The Daily Cup` and the active address, reviews, and café identity are fictional sample content.
- The coffee-bean entry video may have source/licensing or attribution requirements; verify usage rights before public/commercial deployment.
- Images downloaded from external services must be checked against their original licenses.
- Attached/personal images should only be published with permission.

## Repository

Source: https://github.com/Sanjeev032/Cafebrook.git

## License

No software license is defined in this repository. Add a license file before permitting reuse or distribution of the project code and assets.
