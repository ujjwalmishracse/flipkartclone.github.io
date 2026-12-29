# Contributing

Contributions that keep this Flipkart Clone lightweight, accessible, and dependency-free are welcome.

## Local Preview

Because this is a static HTML/CSS/JavaScript project, you can open `index.html` directly in a browser or serve it locally:

```powershell
npx serve .
# or with Python:
python -m http.server 8080
```

## Code Conventions

- Keep the project vanilla HTML, CSS, and JavaScript (no unnecessary frameworks or build steps).
- Use CSS custom properties defined in `:root` inside `style.css` for colors, radii, and shadows.
- Provide descriptive `alt` text and keyboard focus states for any new interactive element.
- Keep commits small, focused, and written in the imperative mood (e.g., `Fix mobile navbar spacing`).

## Before Opening a Pull Request

Run the local verification script:

```powershell
powershell -ExecutionPolicy Bypass -File .\verify.ps1
```

Confirm there are no broken local image paths, JavaScript syntax errors, or unintended changes.
