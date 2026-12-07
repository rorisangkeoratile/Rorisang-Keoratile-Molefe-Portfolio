# Rorisang Keoratile Molefe · Portfolio

Personal portfolio of **Rorisang Keoratile Molefe**, a Junior Full Stack Developer (DevOps, IoT & AI) based in Pretoria.

The site is styled after South African road signs, which are made to be read at a glance:

- **Green direction boards** show identity, navigation and projects.
- **Yellow roadworks signs** show work in progress (the ICEP internship).
- **Brown landmark signs** show achievements and certifications.
- **Blue information signs** show education and contact details.

A kilometre marker in the corner shows how far down the page you are.

## Stack

Plain HTML, CSS and JavaScript with no build step. The Overpass font is self-hosted in `assets/fonts/`.

```
index.html    page content
styles.css    sign system, layout, responsive rules
script.js     scroll odometer (KM 0–5)
assets/fonts  Overpass woff2 (SIL Open Font License)
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## Deploy to GitHub Pages

1. Push this repository to GitHub.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, then pick `main` and `/ (root)`.
4. The site goes live at `https://<your-username>.github.io/<repo-name>/`.

## Updating content

All text lives in `index.html`. To add a project, copy an `<article class="route">` block in the Projects section. Use the `route--wide`, `route--side`, `route--half` and `route--quarter` classes to set how much of the row it spans (7, 5, 6 or 3 of 12 columns).
