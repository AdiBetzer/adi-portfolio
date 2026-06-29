<<<<<<< HEAD
# My Portfolio — Angular Single Page

## Quick Start

### 1. Scaffold the Angular project
```bash
ng new my-portfolio --standalone --routing=false --style=scss
cd my-portfolio
```

### 2. Replace the src/ files
Copy everything from this folder into your project's `src/` directory,
replacing the default files Angular generated.

### 3. Run locally
```bash
ng serve
```
Open http://localhost:4200

---

## Customise

| What              | Where                                              |
|-------------------|----------------------------------------------------|
| Your name         | `navbar.component.ts` → `logo` + `footer.component.html` |
| Hero headline     | `hero.component.html`                              |
| Your photo        | `hero.component.html` → replace `.image-placeholder` with `<img src="assets/your-photo.jpg">` |
| Bio text          | `about.component.html`                             |
| Stats (12+, 50+…) | `about.component.html`                             |
| Services list     | `services.component.ts` → `services` array        |
| Portfolio images  | `portfolio.component.ts` → `items` array + `src/assets/portfolio/` |
| Contact email     | `contact.component.html`                           |
| Social links      | `footer.component.html`                            |
| Accent color      | `styles.scss` → `--accent`                        |

---

## Connect the Contact Form (free options)

**Formspree** (easiest):
1. Sign up at formspree.io and create a form
2. In `contact.component.ts`, replace `onSubmit()` with a fetch to your Formspree endpoint

```ts
async onSubmit() {
  await fetch('https://formspree.io/f/YOUR_ID', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(this.form)
  });
  this.submitted.set(true);
}
```

---

## Deploy to Vercel

```bash
# Build
ng build

# Push to GitHub, then import repo at vercel.com
# Build command:   ng build
# Output dir:      dist/my-portfolio/browser
```

Then connect your .co.il domain in Vercel → Settings → Domains.
=======
# adi-portfolio
adi-portfolio
>>>>>>> 1c700736dc6840c42350f230ba21f2cc48019392
