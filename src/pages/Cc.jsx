import React, { useMemo, useState } from "react";
import Header from "../components/Header";
import "./Cc.css";

function normalizeHex(input) {
  const cleaned = input.trim().replace(/^#/, "");
  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return `#${cleaned.toLowerCase()}`;
  }
  return null;
}

function hexToHsl(hex) {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / d + 2) / 6;
        break;
      default:
        h = ((r - g) / d + 4) / 6;
        break;
    }
  }

  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
}

function hslToHex(h, s, l) {
  const hue = ((h % 360) + 360) % 360;
  const sat = Math.max(0, Math.min(100, s)) / 100;
  const light = Math.max(0, Math.min(100, l)) / 100;

  const c = (1 - Math.abs(2 * light - 1)) * sat;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = light - c / 2;
  let r = 0;
  let g = 0;
  let b = 0;

  if (hue < 60) {
    [r, g, b] = [c, x, 0];
  } else if (hue < 120) {
    [r, g, b] = [x, c, 0];
  } else if (hue < 180) {
    [r, g, b] = [0, c, x];
  } else if (hue < 240) {
    [r, g, b] = [0, x, c];
  } else if (hue < 300) {
    [r, g, b] = [x, 0, c];
  } else {
    [r, g, b] = [c, 0, x];
  }

  const toHex = (n) =>
    Math.round((n + m) * 255)
      .toString(16)
      .padStart(2, "0");

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

const CURATED_PRESETS = [
  {
    name: "Very Peri & Warm Sand",
    base: "#6667ab",
    colors: ["#6667ab", "#c9d5ee", "#e8d5b7"],
  },
  {
    name: "Classic Blue & Coral",
    base: "#0f4c81",
    colors: ["#0f4c81", "#ff6f61", "#f4f1ea"],
  },
  {
    name: "Illuminating & Ultimate Gray",
    base: "#f5df4d",
    colors: ["#f5df4d", "#939597", "#2e3136"],
  },
  {
    name: "Emerald & Blush",
    base: "#009473",
    colors: ["#009473", "#f7cac9", "#f8f5f2"],
  },
];

export default function Cc() {
  const [baseColor, setBaseColor] = useState("#6667ab");
  const [hexDraft, setHexDraft] = useState("#6667ab");
  const [copiedHex, setCopiedHex] = useState("");

  const harmonies = useMemo(() => {
    const [h, s, l] = hexToHsl(baseColor);
    return [
      {
        title: "Complementary",
        description: "Opposite hue contrast",
        colors: [baseColor, hslToHex(h + 180, s, l)],
      },
      {
        title: "Analogous",
        description: "Neighboring tones",
        colors: [
          hslToHex(h - 30, s, l),
          baseColor,
          hslToHex(h + 30, s, l),
        ],
      },
      {
        title: "Triadic",
        description: "Balanced 120° triad",
        colors: [
          baseColor,
          hslToHex(h + 120, s, l),
          hslToHex(h + 240, s, l),
        ],
      },
      {
        title: "Split Complementary",
        description: "Soft high-contrast trio",
        colors: [
          baseColor,
          hslToHex(h + 150, s, l),
          hslToHex(h + 210, s, l),
        ],
      },
    ];
  }, [baseColor]);

  const handleColorInput = (value) => {
    setBaseColor(value);
    setHexDraft(value);
  };

  const handleHexChange = (event) => {
    const value = event.target.value;
    setHexDraft(value);
    const valid = normalizeHex(value);
    if (valid) {
      setBaseColor(valid);
    }
  };

  const handleCopy = (hex) => {
    const upper = hex.toUpperCase();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(upper).catch(() => {});
    }
    setCopiedHex(upper);
    window.setTimeout(() => {
      setCopiedHex((prev) => (prev === upper ? "" : prev));
    }, 1800);
  };

  return (
    <div className="cc-page">
      <Header />
      <main className="cc-main">
        <section className="cc-hero">
          <div>
            <h1 className="cc-title">Color Combination</h1>
            <p className="cc-subtitle">
              Pick a base color to explore harmonious palettes, or click any
              swatch to copy its HEX code.
            </p>
          </div>
          <div className="cc-picker-card">
            <input
              type="color"
              className="cc-color-input"
              aria-label="Base color picker"
              value={baseColor}
              onChange={(e) => handleColorInput(e.target.value)}
            />
            <div className="cc-picker-meta">
              <label className="cc-picker-label" htmlFor="base-hex-input">
                Base HEX
              </label>
              <input
                id="base-hex-input"
                type="text"
                className="cc-hex-input"
                value={hexDraft.toUpperCase()}
                onChange={handleHexChange}
                maxLength={7}
              />
            </div>
          </div>
        </section>

        <section className="cc-grid" aria-label="Generated color harmonies">
          {harmonies.map((group) => (
            <article key={group.title} className="cc-harmony-card">
              <div className="cc-harmony-header">
                <h2 className="cc-harmony-title">{group.title}</h2>
                <span className="cc-harmony-desc">{group.description}</span>
              </div>
              <div className="cc-swatches">
                {group.colors.map((hex, index) => (
                  <button
                    key={`${group.title}-${index}`}
                    type="button"
                    className="cc-swatch-btn"
                    onClick={() => handleCopy(hex)}
                    title={`Copy ${hex.toUpperCase()}`}
                  >
                    <span
                      className="cc-swatch-tile"
                      style={{ backgroundColor: hex }}
                    />
                    <span className="cc-swatch-hex">{hex.toUpperCase()}</span>
                  </button>
                ))}
              </div>
            </article>
          ))}
        </section>

        <section aria-label="Curated color presets">
          <h2 className="cc-section-heading">Pantone-Inspired Presets</h2>
          <div className="cc-presets">
            {CURATED_PRESETS.map((preset) => (
              <button
                key={preset.name}
                type="button"
                className="cc-preset-btn"
                onClick={() => handleColorInput(preset.base)}
              >
                <div className="cc-preset-strip">
                  {preset.colors.map((hex) => (
                    <span key={hex} style={{ backgroundColor: hex }} />
                  ))}
                </div>
                <span className="cc-preset-name">{preset.name}</span>
                <span className="cc-preset-codes">
                  {preset.colors.map((c) => c.toUpperCase()).join(" · ")}
                </span>
              </button>
            ))}
          </div>
        </section>
      </main>

      {copiedHex && (
        <div className="cc-toast" role="status" aria-live="polite">
          Copied {copiedHex}
        </div>
      )}
    </div>
  );
}
