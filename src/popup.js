/**
 * PixSpectra - Main Popup Controller
 * Apache 2.0 License | Author: Maseer Ahamed
 */

import { hexToRgb, rgbToHsl, getContrastRating } from './color-utils.js';

let currentHex = null;
let history = [];

// DOM References
const pickBtn = document.getElementById('pick-btn');
const swatchPreview = document.getElementById('swatch-preview');
const colorLabel = document.getElementById('color-label');
const contrastBadge = document.getElementById('contrast-badge');
const hexTitle = document.getElementById('hex-title');
const valHex = document.getElementById('val-hex');
const valRgb = document.getElementById('val-rgb');
const valHsl = document.getElementById('val-hsl');
const paletteGrid = document.getElementById('palette-grid');
const exportBtn = document.getElementById('export-btn');
const clearBtn = document.getElementById('clear-btn');
const toast = document.getElementById('toast');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  chrome.storage.local.get(['pixSpectraHistory', 'lastColor'], (result) => {
    if (result.lastColor) {
      updateActiveColor(result.lastColor, false);
    } else {
      renderEmptyState();
    }

    if (result.pixSpectraHistory && Array.isArray(result.pixSpectraHistory)) {
      history = result.pixSpectraHistory;
      renderHistory();
    }
  });

  setupEvents();
});

function setupEvents() {
  // EyeDropper API Trigger
  pickBtn.addEventListener('click', async () => {
    if (!window.EyeDropper) {
      showToast('EyeDropper not supported in this browser version.');
      return;
    }

    try {
      const eyeDropper = new EyeDropper();
      const result = await eyeDropper.open();
      if (result && result.sRGBHex) {
        updateActiveColor(result.sRGBHex, true);
        copyToClipboard(result.sRGBHex, `Sampled ${result.sRGBHex}`);
      }
    } catch (err) {
      // User pressed Esc (canceled)
    }
  });

  // Click-to-copy rows
  document.querySelectorAll('.format-row').forEach(row => {
    row.addEventListener('click', () => {
      if (!currentHex) {
        showToast('Please pick a color first!');
        return;
      }
      const format = row.getAttribute('data-format');
      let textToCopy = '';
      if (format === 'hex') textToCopy = valHex.textContent;
      if (format === 'rgb') textToCopy = valRgb.textContent;
      if (format === 'hsl') textToCopy = valHsl.textContent;

      copyToClipboard(textToCopy, `Copied ${textToCopy}`);
    });
  });

  // Export CSS Palette
  exportBtn.addEventListener('click', () => {
    if (history.length === 0) {
      showToast('Palette is empty.');
      return;
    }
    const cssVars = history
      .map((hex, i) => `  --color-${i + 1}: ${hex};`)
      .join('\n');
    const snippet = `:root {\n${cssVars}\n}`;
    copyToClipboard(snippet, 'Exported CSS variables!');
  });

  // Clear History
  clearBtn.addEventListener('click', () => {
    history = [];
    currentHex = null;
    chrome.storage.local.remove(['pixSpectraHistory', 'lastColor'], () => {
      renderHistory();
      renderEmptyState();
      showToast('History cleared.');
    });
  });
}

// Initial Empty State
function renderEmptyState() {
  currentHex = null;
  swatchPreview.classList.add('empty');
  swatchPreview.style.backgroundColor = 'transparent';
  colorLabel.textContent = 'NO COLOR PICKED';
  contrastBadge.classList.add('hidden');
  hexTitle.textContent = 'Click "Pick"';
  valHex.textContent = '—';
  valRgb.textContent = '—';
  valHsl.textContent = '—';
}

// Active Picked State
function updateActiveColor(hex, addToHistory = true) {
  currentHex = hex.toUpperCase();
  const rgb = hexToRgb(currentHex);
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
  const contrast = getContrastRating(currentHex);

  colorLabel.textContent = 'PICKED COLOR';
  hexTitle.textContent = currentHex;
  valHex.textContent = currentHex;
  valRgb.textContent = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
  valHsl.textContent = hsl.string;

  // Clean Swatch Box
  swatchPreview.classList.remove('empty');
  swatchPreview.style.backgroundColor = currentHex;

  // 100% Transparent Contrast Badge (e.g., "8.7:1 AAA • Black")
  contrastBadge.textContent = contrast.badgeText;
  contrastBadge.title = `Contrast Ratio ${contrast.score}:1 against ${contrast.targetText} text`;
  contrastBadge.className = 'contrast-pill';

  if (contrast.grade.includes('AAA') || contrast.grade === 'AA') {
    // Green Pass
  } else if (contrast.grade.includes('Large')) {
    contrastBadge.classList.add('amber');
  } else {
    contrastBadge.classList.add('fail');
  }

  contrastBadge.classList.remove('hidden');

  chrome.storage.local.set({ lastColor: currentHex });

  if (addToHistory) {
    history = [currentHex, ...history.filter(c => c !== currentHex)].slice(0, 16);
    chrome.storage.local.set({ pixSpectraHistory: history });
    renderHistory();
  }
}

function renderHistory() {
  paletteGrid.innerHTML = '';
  history.forEach(hex => {
    const item = document.createElement('div');
    item.className = 'palette-item';
    item.style.backgroundColor = hex;
    item.title = hex;
    item.addEventListener('click', () => {
      updateActiveColor(hex, false);
      copyToClipboard(hex, `Copied ${hex}`);
    });
    paletteGrid.appendChild(item);
  });
}

function copyToClipboard(text, message) {
  navigator.clipboard.writeText(text).then(() => {
    showToast(message);
  });
}

let toastTimeout;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('visible');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('visible');
  }, 1800);
}