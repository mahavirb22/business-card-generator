# Digital Business Card Generator

A modern, static digital business card app built with plain HTML, CSS, and JavaScript. Users can enter their details, upload a profile image, switch between multiple glassmorphism templates, and export the final card as an image or PDF.

## Features

- Name and profile image support
- Editable contact and social links
- Multiple card templates
- Live preview with glassmorphism styling
- Download as PNG image
- Download as PDF
- Fully responsive layout

## Project Screenshot

> Screenshot of the finished card here to show the UI in action.

<img width="1919" height="1074" alt="image" src="https://github.com/user-attachments/assets/4acd06f4-569b-47b2-808e-f243d697ba3a" />

## How to Run

1. Open the project folder in a browser or local server.
2. Open `index.html` directly, or serve the folder with a local HTTP server.
3. Fill in the form on the left and watch the preview update instantly.
4. Click **Download Image** or **Download PDF** to export your card.

### Optional local server

If you want to run it with a local server, you can use any simple static server, for example:

```bash
python -m http.server 8000
```

Then open `http://127.0.0.1:8000` in your browser.

## File Structure

```text
index.html   # App markup and CDN library imports
styles.css    # Glassmorphism layout and template styling
script.js     # Live preview, template switching, and export logic
README.md     # Project documentation
```

## Customization Ideas

- Add more template themes
- Include QR code generation
- Support drag-and-drop image upload
- Add more social platforms
- Match the export size to a real business card print format

## Notes

The app uses `html2canvas` and `jsPDF` from CDN links for export functionality, so an internet connection is needed for downloads unless you bundle those libraries locally.
