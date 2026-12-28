# Aravinth Kumar G – Portfolio Website

A modern, premium-quality portfolio for a Software Test Engineer.  
**Live URL:** `https://aravinth-guna.github.io/portfolio/` _(after deployment)_

---

## 📁 Folder Structure

```
portfolio/
├── index.html                  ← Main webpage (all sections)
├── assets/
│   ├── css/
│   │   └── style.css           ← All styles (dark navy theme)
│   ├── js/
│   │   └── main.js             ← Interactivity & animations
│   ├── images/
│   │   └── profile.jpg         ← ⬅ ADD YOUR PHOTO HERE
│   └── resume/
│       └── Aravinth_Kumar_Resume.pdf  ← ⬅ ADD YOUR RESUME PDF HERE
└── README.md
```

---

## 🖼️ Adding Your Profile Photo

1. Take or find a professional headshot (square crop works best).
2. Save it as `profile.jpg` inside `assets/images/`.
3. Open `index.html` and find this comment in the Hero section:
   ```html
   <!-- Replace <img> below with your actual photo: -->
   <!-- <img src="assets/images/profile.jpg" alt="Aravinth Kumar G" /> -->
   <div class="profile-initials">AK</div>
   ```
4. Uncomment the `<img>` tag and delete (or comment) the `<div class="profile-initials">` div.
5. Repeat the same step in the **About** section's `<div class="about-avatar">`.

---

## 📄 Adding Your Resume

1. Copy your best resume PDF into `assets/resume/`.
2. Rename it to `Aravinth_Kumar_Resume.pdf` (or update the `href` attributes in `index.html`).
3. The **Download Resume** button and the navbar link will work automatically.

---

## 🔗 Updating Project GitHub Links

In `index.html`, each project card has:
```html
<a href="#" class="project-link" target="_blank" rel="noopener">
  <i class="bx bxl-github"></i> GitHub
</a>
```
Replace `href="#"` with your actual GitHub repository URL for each project.

---

## 🚀 Deploying to GitHub Pages (Free Hosting)

### Step 1 – Create a GitHub Repository

1. Go to [github.com](https://github.com) → **New repository**.
2. Name it `portfolio` (or `aravinth-guna.github.io`).
3. Set visibility to **Public**.
4. Do **not** initialise with a README (you have one locally).

### Step 2 – Push Your Code

Open a terminal in your `portfolio/` folder:

```bash
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main
```

> Replace `YOUR_USERNAME` with your GitHub username.

### Step 3 – Enable GitHub Pages

1. Go to your repository on GitHub.
2. Click **Settings** → **Pages** (left sidebar).
3. Under **Source**, select `main` branch → `/ (root)` folder → **Save**.
4. GitHub will show:  
   `Your site is published at https://aravinth-guna.github.io/portfolio/`

### Step 4 – Wait & Visit

It takes **1–3 minutes** for GitHub Pages to build.  
Your portfolio will be live at the URL shown.

---

## ✅ Update Checklist

- [ ] Add `profile.jpg` to `assets/images/`
- [ ] Add resume PDF to `assets/resume/`
- [ ] Update GitHub links in project cards
- [ ] Confirm LinkedIn URL is correct (`/in/aravinth-guna`)
- [ ] Confirm GitHub username URL (`github.com/aravinth-guna`)
- [ ] Add Google Analytics (optional)
- [ ] Push to GitHub and enable Pages

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Semantic structure |
| CSS3 | Dark-navy design, animations, responsive layout |
| Vanilla JavaScript | Typewriter, AOS, counters, filters, form |
| Google Fonts (Inter, JetBrains Mono) | Typography |
| Boxicons | Icons |
| GitHub Pages | Hosting |

---

## 📬 Contact

**Aravinth Kumar G**  
📧 aravinthkumar.guna@gmail.com  
🔗 [linkedin.com/in/aravinth-guna](https://www.linkedin.com/in/aravinth-guna/)
