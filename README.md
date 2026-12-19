# Axel Juaneda — Engineering Portfolio

Static portfolio website showcasing projects and experience across **Analog/Digital/Mixed-Signal IC Design**, **Silicon Tapeout**, **RF & Microwave Engineering**, and **Aerospace Systems, Avionics & GNC** at **EPFL**.

## Structure

- `index.html` — Main single-page responsive portfolio
- `styles.css` — Dark & Light theme stylesheet (no build step required)
- `script.js` — Theme switcher, multi-image galleries, category filters, and high-resolution lightbox viewer
- `.nojekyll` — Ensures GitHub Pages serves all folders and assets verbatim
- Project image folders:
  - `Chipathon/` — IHP 130 nm 8-bit Von Neumann CPU + 1 kB SRAM GDSII layout
  - `Antenna Design/` — 3.0 GHz circularly polarized microstrip patch antenna anechoic chamber prototype & Ansys HFSS 3D radiation plots
  - `RocketTeam/` — EPFL Rocket Team VTVL hopper, liquid rocket engine hot-fire, and association photos
  - `PdB/` — EPFL AQUA Lab `FLARE / FADC2` >1 GS/s TSMC 65 nm SAR ADC characterization board (CTAO)
  - `Sola/` — Project Sola custom all-SMD STM32H7 flight-controller PCB & autonomous bio-composite solar aircraft

## Hosting on GitHub Pages

1. Create a new repository on GitHub:
   - Use `<your-github-username>.github.io` for a root personal site (`https://<your-github-username>.github.io/`), **or**
   - Any repository name (e.g. `portfolio`) for a project site (`https://<your-github-username>.github.io/portfolio/`).
2. Push this folder to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio website"
   git branch -M main
   git remote add origin https://github.com/<your-github-username>/<repo-name>.git
   git push -u origin main
   ```
3. In your GitHub repository, open **Settings → Pages**:
   - Under **Build and deployment**, set **Source** to **Deploy from a branch**.
   - Select branch **`main`** and folder **`/ (root)`**, then click **Save**.

> **Privacy note:** Your phone number and date of birth from `cv_axel_juaneda.tex` were intentionally excluded from `index.html` for public web privacy. If you prefer not to publish the raw `.tex` file in a public repository, uncomment `cv_axel_juaneda.tex` in `.gitignore` before running `git add .`.
