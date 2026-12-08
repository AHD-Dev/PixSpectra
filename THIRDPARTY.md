# Third-Party Notices and Standards Attribution

This document describes the external specifications and open standards referenced by **PixSpectra**.

---

## 1. Zero External Dependencies Notice

PixSpectra is intentionally engineered with **zero (0) external third-party software dependencies**.
- No npm runtime packages or node modules are bundled.
- No remote scripts, analytics libraries, or third-party CDNs are utilized.
- All styles, scripts, and interface components are written natively in pure Vanilla JavaScript (ES Modules) and Modern CSS.

---

## 2. Open Web Standards & Mathematics Attribution

The algorithms and APIs implemented within PixSpectra conform to the following open specifications:

### W3C Web Content Accessibility Guidelines (WCAG) 2.1
- **Specification:** Relative Luminance and Contrast Ratio Calculation
- **Organization:** World Wide Web Consortium (W3C)
- **Reference:** https://www.w3.org/TR/WCAG21/#contrast-minimum
- **Usage:** Used in `src/color-utils.js` to compute compliance ratings (AAA, AA, AA Large).

### Chromium WICG EyeDropper API
- **Specification:** Web Incubator Community Group (WICG) EyeDropper API
- **Reference:** https://wicg.github.io/eyedropper-api/
- **Usage:** Used in `src/popup.js` for on-screen pixel sampling.

---

## 3. Project License

All original code within this repository is copyright © 2026 **Maseer Ahamed (AHD-Dev)** and licensed under the **Apache License, Version 2.0**.
