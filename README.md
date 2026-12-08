# Toggle Selector UI Upgrade

A responsive, dependency-free HTML/CSS/JavaScript recreation of the uploaded **TOGGLE SELECTOR UI UPGRADE** video.

## Video content reproduced
- Dark navy/purple gradient background.
- Header: `TOGGLE SELECTOR UI UPGRADE`, subtitle `HTML | CSS | JS`.
- Basic Toggle Selector: a compact white dropdown-style control with lock/private icon, `Private` label and chevron. Its menu offers Private and Public.
- Middle banner: `FOLLOW FOR MORE UI INSPIRATION`.
- Premium Toggle Selector: pill-shaped light segmented control with Private (lock icon) and Public (globe icon), dark animated active slider, plus a separate pill dropdown below that reflects the current selection.
- HTML, CSS and JavaScript source preview panels.

## Interactions
- Basic selector opens a dropdown; choose Private or Public to update the button label and icon.
- Premium segmented selector moves the animated dark slider between Private and Public.
- Premium dropdown opens its own menu and updates the selected state; it stays synchronized with the segmented control.
- Click outside or press Escape to close open dropdowns.
- Respects `prefers-reduced-motion`.

## Run locally
No dependencies or build step required.

```bash
python3 -m http.server 8000
```
Open http://localhost:8000.

## Project structure
```text
toggle-selector-ui-upgrade/
├── index.html
├── css/styles.css
├── js/app.js
└── README.md
```

## Source fidelity
The video visibly shows Private/Public options, lock and globe icons, chevrons, a basic dropdown selector, premium segmented selector with a sliding dark active pill, and a second dropdown selector. Some HTML/CSS/JavaScript panel lines are legible and were used as guidance, including the `active-slider` styling and dropdown option click handling. Not every original source line is legible at this resolution. This is a complete runnable reconstruction of the visible UI and interactions, not a byte-for-byte extraction of the original project. No backend or persistence is connected.
