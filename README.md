<<<<<<< HEAD
# Racheal Abaasa — Developer Portfolio

A clean, professional portfolio website built with plain HTML, CSS, and JavaScript. No frameworks, no build tools — just open in a browser.

## Project Structure

```
portfolio/
├── index.html          ← Main page (all sections here)
├── css/
│   └── style.css       ← All styles + responsive layout
├── js/
│   └── main.js         ← Scroll animations, mobile menu, nav effects
├── assets/
│   └── Abaasa_Racheal_CV.pdf   ← Place your CV PDF here
└── README.md
```

## How to Open & Edit

1. Open the `portfolio/` folder in VS Code
2. Install the **Live Server** extension (by Ritwick Dey) if you haven't
3. Right-click `index.html` → **Open with Live Server**
4. The site opens at `http://127.0.0.1:5500`

Any change you save will instantly refresh in the browser.

## What to Customise

### 1. Add Your CV PDF
Place your CV PDF file inside the `assets/` folder and name it:
```
Abaasa_Racheal_CV.pdf
```
The "Download CV" button in the Contact section is already linked to it.

### 2. Update Your GitHub Link
Search for `rachealabaasa9` in `index.html` and replace with your actual GitHub username.

### 3. Add Real Project Screenshots (optional)
Inside any `.project-card` div, you can add:
```html
<img src="assets/project-name.png" alt="Project screenshot" class="project-img" />
```
Then in `style.css`, add:
```css
.project-img {
  width: 100%;
  border-radius: 8px;
  border: 1px solid rgba(201,185,154,0.3);
  margin-bottom: 0.5rem;
}
```

### 4. Add More Projects
Copy an existing `.project-card` block in `index.html` and fill in the details.

### 5. Change Colours
All colours are CSS variables at the top of `style.css` inside `:root { }`.
Main ones:
- `--teal-deep` → dark background / headings
- `--teal-accent` → highlights / links
- `--cream` → page background
- `--sand` → italic accents

## Deploying (Free Options)

### GitHub Pages (recommended)
1. Push this folder to a GitHub repository
2. Go to Settings → Pages → Deploy from branch → `main` / `root`
3. Your site will be live at `https://yourusername.github.io/portfolio`

### Netlify (drag & drop)
1. Go to [netlify.com](https://netlify.com) and sign in
2. Drag the `portfolio/` folder onto the deploy zone
3. Done — you get a live URL instantly

### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. In the portfolio folder: `vercel`
3. Follow the prompts

---
Built with HTML · CSS · Vanilla JS
=======
# portfolio
Racheal Abaasa portfolio - get to know me 
>>>>>>> 7d2559864e56fee3d788579832194db396459ae0
