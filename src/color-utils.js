/**
 * PixSpectra - Color Utility Engine
 * Apache 2.0 License | Author: Maseer Ahamed
 */

// Convert HEX string to RGB object
export function hexToRgb(hex) {
  let cleaned = hex.replace('#', '').trim();
  if (cleaned.length === 3) {
    cleaned = cleaned.split('').map(c => c + c).join('');
  }
  const num = parseInt(cleaned, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255
  };
}

// Convert RGB to HSL string & values
export function rgbToHsl(r, g, b) {
  r /= 255;
  g /= 255;
  b /= 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;

  if (max === min) {
    h = s = 0;
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
    string: `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`
  };
}

// Official W3C Relative Luminance calculation
function getLuminance(r, g, b) {
  const [rs, gs, bs] = [r, g, b].map(val => {
    val /= 255;
    return val <= 0.03928 ? val / 12.92 : Math.pow((val + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

// 100% Transparent Contrast Ratio against Black & White
export function getContrastRating(hex) {
  const rgb = hexToRgb(hex);
  const lum = getLuminance(rgb.r, rgb.g, rgb.b);
  const whiteLum = 1.0;
  const blackLum = 0.0;

  const contrastWhite = (whiteLum + 0.05) / (lum + 0.05);
  const contrastBlack = (lum + 0.05) / (blackLum + 0.05);

  const bestIsWhite = contrastWhite >= contrastBlack;
  const bestScore = bestIsWhite ? contrastWhite : contrastBlack;

  let grade = "Fail";
  if (bestScore >= 7) grade = "AAA";
  else if (bestScore >= 4.5) grade = "AA";
  else if (bestScore >= 3) grade = "AA Large";

  const targetTextColor = bestIsWhite ? "White" : "Black";
  const ratioFormatted = `${bestScore.toFixed(1)}:1`;

  return {
    score: bestScore.toFixed(2),
    ratioText: ratioFormatted,
    grade: grade,
    targetText: targetTextColor,
    badgeText: grade === "Fail" ? `${ratioFormatted} Fail` : `${ratioFormatted} ${grade} • ${targetTextColor}`,
    bestTextColor: bestIsWhite ? "#FFFFFF" : "#0A0A0C"
  };
}