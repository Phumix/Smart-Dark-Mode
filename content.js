(function () {
  const STYLE_ID = "smart-dark-mode-extension-style";

  function cleanHostname(host) {
    return (host || window.location.hostname || "").toLowerCase().replace(/^www\./, "");
  }

  function getCssForMode(mode, brightness, contrast, sepia, protectImages, customBgColor, customTextColor) {
    const filterString = `brightness(${brightness}%) contrast(${contrast}%) sepia(${sepia}%)`;
    const bg = customBgColor || "#111827";
    const text = customTextColor || "#f8fafc";
    const isProtect = protectImages !== false;

    if (mode === "custombg") {
      return `
        html.smart-dark-mode-active,
        html.smart-dark-mode-active body {
          background-color: ${bg} !important;
          color: ${text} !important;
          filter: ${filterString} !important;
        }
        html.smart-dark-mode-active div,
        html.smart-dark-mode-active main,
        html.smart-dark-mode-active article,
        html.smart-dark-mode-active section,
        html.smart-dark-mode-active header,
        html.smart-dark-mode-active nav,
        html.smart-dark-mode-active footer,
        html.smart-dark-mode-active aside,
        html.smart-dark-mode-active form,
        html.smart-dark-mode-active ul,
        html.smart-dark-mode-active ol,
        html.smart-dark-mode-active li,
        html.smart-dark-mode-active p,
        html.smart-dark-mode-active span,
        html.smart-dark-mode-active h1,
        html.smart-dark-mode-active h2,
        html.smart-dark-mode-active h3,
        html.smart-dark-mode-active h4,
        html.smart-dark-mode-active h5,
        html.smart-dark-mode-active h6 {
          background-color: transparent !important;
          color: inherit !important;
          border-color: rgba(255, 255, 255, 0.12) !important;
        }
        html.smart-dark-mode-active table,
        html.smart-dark-mode-active thead,
        html.smart-dark-mode-active tbody,
        html.smart-dark-mode-active tfoot,
        html.smart-dark-mode-active tr,
        html.smart-dark-mode-active th,
        html.smart-dark-mode-active td {
          background-color: ${bg} !important;
          color: ${text} !important;
          border-color: rgba(255, 255, 255, 0.18) !important;
        }
        html.smart-dark-mode-active th {
          background-color: rgba(255, 255, 255, 0.08) !important;
          color: #38bdf8 !important;
        }
        html.smart-dark-mode-active input,
        html.smart-dark-mode-active textarea,
        html.smart-dark-mode-active select {
          background-color: rgba(255, 255, 255, 0.1) !important;
          color: ${text} !important;
          border: 1px solid rgba(255, 255, 255, 0.25) !important;
        }
        html.smart-dark-mode-active a {
          color: #38bdf8 !important;
        }
      `;
    }

    if (mode === "aggressive") {
      return `
        html.smart-dark-mode-active,
        html.smart-dark-mode-active body {
          background-color: #121316 !important;
          color: #f1f5f9 !important;
          filter: ${filterString} !important;
        }
        html.smart-dark-mode-active div,
        html.smart-dark-mode-active main,
        html.smart-dark-mode-active article,
        html.smart-dark-mode-active section,
        html.smart-dark-mode-active header,
        html.smart-dark-mode-active nav,
        html.smart-dark-mode-active footer,
        html.smart-dark-mode-active aside,
        html.smart-dark-mode-active form,
        html.smart-dark-mode-active ul,
        html.smart-dark-mode-active ol,
        html.smart-dark-mode-active li,
        html.smart-dark-mode-active p,
        html.smart-dark-mode-active span,
        html.smart-dark-mode-active h1,
        html.smart-dark-mode-active h2,
        html.smart-dark-mode-active h3,
        html.smart-dark-mode-active h4,
        html.smart-dark-mode-active h5,
        html.smart-dark-mode-active h6 {
          background-color: transparent !important;
          color: inherit !important;
          border-color: #334155 !important;
        }
        html.smart-dark-mode-active table,
        html.smart-dark-mode-active thead,
        html.smart-dark-mode-active tbody,
        html.smart-dark-mode-active tfoot,
        html.smart-dark-mode-active tr,
        html.smart-dark-mode-active th,
        html.smart-dark-mode-active td {
          background-color: #1e2025 !important;
          color: #f8fafc !important;
          border-color: #374151 !important;
        }
        html.smart-dark-mode-active th {
          background-color: #272a30 !important;
          color: #60a5fa !important;
        }
        html.smart-dark-mode-active input,
        html.smart-dark-mode-active textarea,
        html.smart-dark-mode-active select {
          background-color: #272a30 !important;
          color: #ffffff !important;
          border: 1px solid #4b5563 !important;
        }
        html.smart-dark-mode-active a {
          color: #38bdf8 !important;
        }
      `;
    }

    if (mode === "highcontrast") {
      return `
        html.smart-dark-mode-active,
        html.smart-dark-mode-active body,
        html.smart-dark-mode-active table,
        html.smart-dark-mode-active tr,
        html.smart-dark-mode-active td,
        html.smart-dark-mode-active th,
        html.smart-dark-mode-active div,
        html.smart-dark-mode-active section,
        html.smart-dark-mode-active article,
        html.smart-dark-mode-active header,
        html.smart-dark-mode-active nav,
        html.smart-dark-mode-active footer {
          background-color: #000000 !important;
          color: #ffffff !important;
          border-color: #4b5563 !important;
          filter: ${filterString} !important;
        }
        html.smart-dark-mode-active a {
          color: #38bdf8 !important;
          text-decoration: underline !important;
        }
        html.smart-dark-mode-active th {
          background-color: #111827 !important;
          color: #38bdf8 !important;
        }
        html.smart-dark-mode-active input,
        html.smart-dark-mode-active textarea,
        html.smart-dark-mode-active select {
          background-color: #111827 !important;
          color: #ffffff !important;
          border: 1px solid #6b7280 !important;
        }
      `;
    }

    const imgCss = isProtect ? `
      html.smart-dark-mode-active img,
      html.smart-dark-mode-active video,
      html.smart-dark-mode-active canvas,
      html.smart-dark-mode-active iframe,
      html.smart-dark-mode-active svg,
      html.smart-dark-mode-active [style*="background-image"] {
        filter: invert(1) hue-rotate(180deg) ${mode === "dimmed" ? "opacity(0.95)" : ""} !important;
      }
    ` : "";

    if (mode === "dimmed") {
      return `
        html.smart-dark-mode-active {
          filter: invert(0.88) hue-rotate(180deg) brightness(${brightness * 0.9}%) contrast(${contrast * 0.95}%) sepia(${sepia + 25}%) !important;
          background-color: #1a1b1e !important;
        }
        ${imgCss}
      `;
    }

    return `
      html.smart-dark-mode-active {
        filter: invert(0.92) hue-rotate(180deg) brightness(${brightness}%) contrast(${contrast}%) sepia(${sepia}%) !important;
        background-color: #121212 !important;
      }
      ${imgCss}
    `;
  }

  function applyDarkModeStyles() {
    chrome.storage.local.get(
      ["enabledGlobal", "disabledSites", "globalSettings", "siteSettings"],
      (res) => {
        const enabledGlobal = res.enabledGlobal !== false;
        const disabledSites = res.disabledSites || [];
        const globalSettings = res.globalSettings || { brightness: 100, contrast: 100, sepia: 0, engineMode: "smart", protectImages: true, customBgColor: "#111827", customTextColor: "#f8fafc" };
        const siteSettings = res.siteSettings || {};
        const hostname = cleanHostname(window.location.hostname);

        const isDisabled = disabledSites.includes(hostname);
        const shouldApply = enabledGlobal && !isDisabled;

        let styleEl = document.getElementById(STYLE_ID);

        if (!shouldApply) {
          if (styleEl) styleEl.remove();
          document.documentElement.classList.remove("smart-dark-mode-active");
          return;
        }

        const config = siteSettings[hostname] || globalSettings;
        const brightness = config.brightness ?? 100;
        const contrast = config.contrast ?? 100;
        const sepia = config.sepia ?? 0;
        const mode = config.engineMode || globalSettings.engineMode || "smart";
        const protectImages = config.protectImages ?? globalSettings.protectImages ?? true;
        const customBgColor = config.customBgColor || globalSettings.customBgColor || "#111827";
        const customTextColor = config.customTextColor || globalSettings.customTextColor || "#f8fafc";

        const css = getCssForMode(mode, brightness, contrast, sepia, protectImages, customBgColor, customTextColor);

        if (!styleEl) {
          styleEl = document.createElement("style");
          styleEl.id = STYLE_ID;
          (document.head || document.documentElement).appendChild(styleEl);
        }

        styleEl.textContent = css;
        document.documentElement.classList.add("smart-dark-mode-active");
      }
    );
  }

  applyDarkModeStyles();

  chrome.storage.onChanged.addListener((changes, namespace) => {
    if (namespace === "local") {
      applyDarkModeStyles();
    }
  });

  chrome.runtime.onMessage.addListener((msg) => {
    if (msg && msg.type === "SETTINGS_UPDATED") {
      applyDarkModeStyles();
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyDarkModeStyles);
  }
})();
