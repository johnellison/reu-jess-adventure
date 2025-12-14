# Quickstart: Interactive Australia Dangerous Animals Map

**Time to first playable**: ~5 minutes

## Prerequisites

- Any modern web browser (Chrome, Safari, Firefox, Edge)
- A text editor (VS Code, Sublime, or even Notepad)
- Git (for version control and deployment)

**No npm, no node, no build tools required.**

---

## 1. Clone and Open

```bash
git clone https://github.com/johnellison/reu-jess-adventure.git
cd reu-jess-adventure
```

Then simply open `index.html` in your browser:
- **macOS**: `open index.html`
- **Windows**: `start index.html`
- **Linux**: `xdg-open index.html`

Or drag `index.html` onto your browser window.

---

## 2. Project Structure

```
reu-jess-adventure/
├── index.html          # Open this to play!
├── style.css           # All the colorful styles
├── app.js              # All the interactivity
├── data/
│   └── animals.json    # Animal data (edit to add/change animals)
└── images/
    ├── map-australia.svg
    └── animals/
        ├── box-jellyfish.jpg
        └── ... (8 animal photos)
```

---

## 3. How It Works

### The Map (SVG)
- `images/map-australia.svg` contains `<path>` elements for each region
- Each path has an `id` matching a region in `animals.json`
- Click handlers are attached to each path in `app.js`

### The Data (JSON)
- `data/animals.json` contains all regions and animals
- Edit this file to change facts, add animals, or modify regions
- Changes take effect on page refresh - no build step!

### Progress (localStorage)
- Discovered regions are saved to browser localStorage
- Progress persists across sessions
- Clear with: `localStorage.removeItem('australia-animals-progress')`

### Audio (Web Speech API)
- Uses browser's built-in text-to-speech
- No external services or API keys needed
- Works offline

---

## 4. Make Changes

### Edit Animal Facts
1. Open `data/animals.json`
2. Find the animal you want to change
3. Edit the `facts` array
4. Save and refresh browser

### Add a New Animal
1. Add a new region `<path>` to the SVG with a unique `id`
2. Add region entry to `animals.json` with matching `id`
3. Add animal entry with `regionId` pointing to the new region
4. Add animal photo to `images/animals/`

### Change Colors
1. Open `style.css`
2. Edit CSS custom properties at the top
3. Save and refresh

---

## 5. Deploy to GitHub Pages

```bash
# Make sure you're on main branch
git checkout main

# Commit your changes
git add .
git commit -m "Update animal facts"

# Push to GitHub
git push origin main
```

Then enable GitHub Pages:
1. Go to repo Settings → Pages
2. Source: Deploy from branch
3. Branch: main, folder: / (root)
4. Save

Your site will be live at: `https://johnellison.github.io/reu-jess-adventure/`

---

## 6. Test Checklist

Run through these manually to verify everything works:

- [ ] Map loads and displays all 8 regions
- [ ] Tapping a region shows animal card
- [ ] Animal card shows real photo, name, facts
- [ ] Audio button plays animal name and facts
- [ ] Discovered regions show visual indicator
- [ ] Collection view shows discovered animals
- [ ] Progress counter updates correctly
- [ ] Progress persists after page refresh
- [ ] Works on mobile (touch targets large enough)

---

## 7. Troubleshooting

### Audio not playing?
- Check browser permissions for audio
- Some browsers require user interaction before audio plays
- Try clicking anywhere on page first, then audio button

### Progress not saving?
- Check browser allows localStorage
- Private/incognito mode may block localStorage
- Check console for errors: `Cmd+Option+J` (Mac) or `F12` (Windows)

### SVG regions not clickable?
- Ensure each `<path>` has `pointer-events: all` in CSS
- Check that path `id` matches region `id` in JSON
- Verify no overlapping elements blocking clicks

### Images not loading?
- Check image path in `animals.json` matches actual file location
- Paths are relative to `index.html`
- Check browser console for 404 errors

---

## 8. Local Development Tips

### Live Reload (Optional)
If you want auto-refresh on file changes:

```bash
# Using Python (usually pre-installed on Mac/Linux)
python3 -m http.server 8000
# Then open http://localhost:8000

# Or using Node's serve (if you have Node)
npx serve
```

### Browser DevTools
- `Cmd+Option+J` (Mac) or `F12` (Windows) to open console
- Check localStorage: Application tab → Local Storage
- Test mobile: Toggle device toolbar in DevTools

---

## Quick Reference

| Task | How |
|------|-----|
| Run locally | Open `index.html` in browser |
| Edit content | Modify `data/animals.json` |
| Change styles | Modify `style.css` |
| Add logic | Modify `app.js` |
| Deploy | Push to main branch |
| Clear progress | `localStorage.removeItem('australia-animals-progress')` |
| Test audio | `speechSynthesis.speak(new SpeechSynthesisUtterance('Test'))` |
