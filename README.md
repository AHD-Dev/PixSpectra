# 🎨 PixSpectra - Precision Eyedropper & Palette Studio

<p align="center">
  <img src="assets/icons/icon-128.png" width="96" height="96" alt="PixSpectra Logo" />
</p>

<p align="center">
  A high-performance, developer-first Chromium browser extension for pixel-perfect screen color picking, real-time multi-format conversions, live W3C WCAG accessibility contrast scoring, and local palette management.
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-Apache%202.0-blue.svg" alt="License: Apache 2.0" /></a>
  <img src="https://img.shields.io/badge/Manifest-V3-success.svg" alt="Manifest V3" />
  <img src="https://img.shields.io/badge/Platform-Chrome%20%7C%20Edge%20%7C%20Brave-orange.svg" alt="Supported Browsers" />
  <img src="https://img.shields.io/badge/Author-Maseer%20Ahamed%20(AHD--Dev)-26acc8.svg" alt="Author" />
</p>

---

## 📸 Preview

<table>
  <tr>
    <td align="center"><b>Adaptive Light Theme</b></td>
    <td align="center"><b>Obsidian Dark Theme</b></td>
  </tr>
  <tr>
    <td><img src="assets/preview-light.png" alt="PixSpectra Light Theme Preview" width="100%" /></td>
    <td><img src="assets/preview-dark.png" alt="PixSpectra Dark Theme Preview" width="100%" /></td>
  </tr>
</table>

---

## ✨ Key Features

- 🎯 **Native Chromium Eyedropper:** Instant, zero-latency color sampling across any active browser viewport, image, or web element.
- 🔄 **1-Click Format Conversion:** Instant clipboard copying for **HEX**, **RGB**, and **HSL** formats.
- ♿ **W3C WCAG 2.1 Accessibility Engine:** Real-time contrast ratio assessment displaying the exact mathematical score and readable text recommendation (e.g., `8.7:1 AAA • Black` or `5.4:1 AA • White`).
- 🎨 **Persistent Palette History:** Safely stores your recent color selections in local browser storage (`chrome.storage.local`).
- 💾 **1-Click CSS Export:** Export your entire history palette as standardized CSS Custom Properties (`:root { --color-1: ... }`).
- 🌓 **Adaptive System Theme:** Seamlessly conforms to system Dark and Light appearance preferences.
- 🔒 **Privacy-First & 100% Offline:** Zero tracking, zero telemetry, no external network requests. Works entirely offline.

---

## 🛠️ Architecture & Tech Stack

- **Standard:** Chrome Extension Manifest V3
- **Engine:** Chromium Native `EyeDropper` API
- **Color Mathematics:** IEC 61966-2-1 & W3C WCAG 2.1 Relative Luminance Standards
- **Storage:** `chrome.storage.local`
- **Design System:** Pure Vanilla CSS (Glassmorphism & Adaptive Obsidian/Light Themes)
- **External Dependencies:** **0 (Pure Native Web Standards)**

---

## 📥 Installation (Developer Mode)

1. Clone or download this repository:
   ```bash
   git clone https://github.com/AHD-Dev/PixSpectra.git
   ```
2. Open your Chromium-based browser:
   - **Google Chrome:** `chrome://extensions`
   - **Microsoft Edge:** `edge://extensions`
   - **Brave Browser:** `brave://extensions`
3. Enable **Developer Mode** (toggle in the top-right corner).
4. Click **Load unpacked**.
5. Select the root folder containing `manifest.json`.
6. Pin **PixSpectra** to your browser toolbar for instant 1-click access.

---

## 📂 Project Structure

```text
PixSpectra/
├── assets/
│   ├── icons/
│   │   ├── icon-16.png
│   │   ├── icon-32.png
│   │   ├── icon-48.png
│   │   └── icon-128.png
│   ├── preview-dark.png    # Dark theme screenshot
│   └── preview-light.png   # Light theme screenshot
├── src/
│   ├── popup.html          # Clean application interface
│   ├── popup.css           # Adaptive Cyber-Cyan styling
│   ├── popup.js            # Main controller & clipboard events
│   └── color-utils.js      # W3C color math & contrast calculation
├── manifest.json           # Manifest V3 configuration
├── LICENSE                 # Apache License 2.0
├── CONTRIBUTING.md         # Community fork & maintenance guide
├── THIRDPARTY.md           # Standards and licensing notice
└── README.md               # Documentation
```

---

## 📌 Project Status & Community Maintenance

This project is released as **feature-complete (`v1.0.0`)** under the **Apache License 2.0**.
- Please note that the original author does not actively maintain this repository or provide support for issues or pull requests.
- **Community Forks Welcome:** Developers are encouraged to fork this repository, build upon it, and maintain their own versions freely. See [CONTRIBUTING.md](CONTRIBUTING.md) for details.

---

## 🤖 Development Disclosure

Architected and built by **Maseer Ahamed (AHD-Dev)** using AI-assisted development workflows.

---

## 📄 License

Distributed under the Apache License 2.0. See the [LICENSE](LICENSE) file for complete terms.
