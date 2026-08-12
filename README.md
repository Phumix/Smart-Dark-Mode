# Smart Dark Mode Enabler - Chrome Extension (Manifest V3)

A lightweight, open-source Chrome extension that forces smart dark mode on any website. Features site-specific customization, multiple dark engine modes, image/media protection, background color pickers, brightness/contrast sliders, and a whitelist manager.

## Features
- **Manifest V3 Compliant**: Uses modern Chrome extension APIs and Service Worker architecture.
- **Multiple Engine Modes**:
  - **Smart Invert**: Smart CSS filter inversion with media protection.
  - **Aggressive**: Deep element background & text overrides for stubborn tables and forms.
  - **OLED Black**: High-contrast true pitch black (#000000) for OLED screens.
  - **Warm Dimmed**: Warm, low-glare dark tint for evening reading.
  - **Custom Background**: Pick exact custom background colors per site or globally.
- **Image & Media Protection**: Protects images, videos, canvas, and SVGs from unwanted color inversion.
- **Per-Site Adjustments**: Customize engine mode, brightness, contrast, and sepia per domain or globally.
- **Context Menu Quick Toggle**: Right-click anywhere on a web page to toggle dark mode for that site.
- **Whitelist Manager**: View and manage all excluded domains in one central tab.

## Extension File Structure
```text
├── manifest.json      # Extension configuration (Manifest V3)
├── content.js         # Page injection script for applying dark styles
├── background.js      # Background Service Worker and context menu handler
├── popup.html         # Extension popup menu interface
├── popup.js           # Popup interactive logic and storage sync
├── popup.css          # Popup styling
├── icons/             # App icons (16x16, 48x48, 128x128)
├── README.md          # Documentation and installation guide
└── LICENSE            # Open Source MIT License
```

## Installation Instructions (Google Chrome & Edge)

### Option 1: Load Unpacked Source Code
1. Clone or download this repository to your computer.
2. Open Google Chrome or Microsoft Edge and navigate to:
   - Chrome: `chrome://extensions`
   - Edge: `edge://extensions`
3. Enable **Developer mode** using the toggle switch in the top right corner.
4. Click **Load unpacked** in the top left corner.
5. Select the folder containing `manifest.json`.
6. The extension is now installed and active!

### Option 2: Install from Released ZIP File
1. Download the `smart-dark-mode-extension.zip` file from the GitHub Releases page.
2. Extract the contents of the ZIP file to a local folder.
3. Open `chrome://extensions`, enable **Developer mode**, click **Load unpacked**, and select the extracted folder.

## Open Source & License
This project is open-source and released under the [MIT License](LICENSE). Feel free to use, modify, and distribute it.
