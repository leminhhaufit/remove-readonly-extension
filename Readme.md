# Auto Remove Readonly

A lightweight Google Chrome extension that automatically unlocks restricted input fields by removing the 'readonly' attribute across all web pages.

## Features

- **Fully Automatic:** Scans and removes the 'readonly' restriction immediately when a page loads without requiring any manual clicks.
- **Dynamic Content Support:** Utilizes MutationObserver technology to actively detect and unlock newly injected input fields from AJAX, React, Vue, or Angular without needing a page refresh.
- **Dialog Bypass:** Automatically detects and suppresses common promotional or upgrade popups triggered by focusing on locked fields, while preserving standard webpage scrolling.
- **Resource Efficient:** Written in pure, lightweight JavaScript to ensure optimal performance with zero system overhead.
- **Privacy Focused:** Operates entirely locally within your browser. Does not track, collect, or transmit any user data.

## Directory Structure

```text
auto-remove-readonly/
├── manifest.json
├── content.js
├── edit.png
└── README.md
```

## Installation

### For Development (Load Unpacked)

1. Clone or download this repository to your local machine.
2. Ensure that your folder contains `manifest.json`, `content.js`, and your extension icon named `edit.png`.
3. Open Google Chrome and navigate to `chrome://extensions/`.
4. Enable **Developer mode** using the toggle switch in the top-right corner.
5. Click the **Load unpacked** button in the top-left corner.
6. Select the folder containing the extension files.

The extension is now active and will run automatically on all web pages.

### For Chrome Web Store Deployment

1. Compress the contents of the extension directory (excluding this README file) into a standard ZIP archive.
2. Log into the Chrome Developer Dashboard.
3. Upload the ZIP archive and fill out the required store listing details.

## Technical Details

- **Manifest Version:** 3
- **Permissions:** None (utilizes standard content script injection under `<all_urls>`)
- **Injection Timing:** `document_end`

## License

This project is licensed under the MIT License. Feel free to modify and distribute it as needed.
