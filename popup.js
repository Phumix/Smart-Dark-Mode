document.addEventListener("DOMContentLoaded", () => {
  let currentHostname = "";

  const globalToggle = document.getElementById("globalToggle");
  const siteToggle = document.getElementById("siteToggle");
  const currentDomainText = document.getElementById("currentDomainText");

  const siteBrightness = document.getElementById("siteBrightness");
  const siteContrast = document.getElementById("siteContrast");
  const siteSepia = document.getElementById("siteSepia");

  const siteBrightnessVal = document.getElementById("siteBrightnessVal");
  const siteContrastVal = document.getElementById("siteContrastVal");
  const siteSepiaVal = document.getElementById("siteSepiaVal");

  const siteCustomBgRow = document.getElementById("siteCustomBgRow");
  const siteCustomBgColor = document.getElementById("siteCustomBgColor");
  const siteProtectImages = document.getElementById("siteProtectImages");

  const globalCustomBgRow = document.getElementById("globalCustomBgRow");
  const globalCustomBgColor = document.getElementById("globalCustomBgColor");
  const globalProtectImages = document.getElementById("globalProtectImages");

  const resetSiteBtn = document.getElementById("resetSiteBtn");

  const globalBrightness = document.getElementById("globalBrightness");
  const globalContrast = document.getElementById("globalContrast");
  const globalSepia = document.getElementById("globalSepia");

  const globalBrightnessVal = document.getElementById("globalBrightnessVal");
  const globalContrastVal = document.getElementById("globalContrastVal");
  const globalSepiaVal = document.getElementById("globalSepiaVal");

  const disabledList = document.getElementById("disabledList");
  const clearDisabledBtn = document.getElementById("clearDisabledBtn");

  const systemStatusBox = document.getElementById("systemStatusBox");
  const systemStatusText = document.getElementById("systemStatusText");
  const openChromeSettingsBtn = document.getElementById("openChromeSettingsBtn");

  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  const modeBtns = document.querySelectorAll(".mode-btn");
  const globalModeBtns = document.querySelectorAll(".global-mode-btn");

  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      tabBtns.forEach(b => b.classList.remove("active"));
      tabPanels.forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      const target = btn.getAttribute("data-tab");
      document.getElementById(target).classList.add("active");
    });
  });

  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs && tabs[0] && tabs[0].url) {
      try {
        const u = new URL(tabs[0].url);
        currentHostname = (u.hostname || "").replace(/^www\./, "").toLowerCase();
      } catch (e) {
        currentHostname = "page";
      }
    } else {
      currentHostname = "page";
    }
    currentDomainText.textContent = currentHostname || "current page";
    loadAndRenderSettings();
  });

  checkSystemDarkMode();

  function loadAndRenderSettings() {
    chrome.storage.local.get(null, (data) => {
      const enabledGlobal = data.enabledGlobal !== false;
      const disabledSites = data.disabledSites || [];
      const globalSettings = data.globalSettings || { brightness: 100, contrast: 100, sepia: 0, engineMode: "smart" };
      const siteSettings = data.siteSettings || {};

      globalToggle.checked = enabledGlobal;

      const isSiteDisabled = disabledSites.includes(currentHostname);
      siteToggle.checked = !isSiteDisabled;

      const currentSiteCfg = siteSettings[currentHostname] || globalSettings;
      const siteMode = currentSiteCfg.engineMode || globalSettings.engineMode || "smart";

      modeBtns.forEach(btn => {
        const m = btn.getAttribute("data-mode");
        if (m === siteMode) {
          btn.classList.add("active");
        } else {
          btn.classList.remove("active");
        }
      });

      if (siteMode === "custombg") {
        siteCustomBgRow.classList.remove("hidden");
      } else {
        siteCustomBgRow.classList.add("hidden");
      }
      siteCustomBgColor.value = currentSiteCfg.customBgColor || "#111827";
      siteProtectImages.checked = currentSiteCfg.protectImages !== false;

      const globalMode = globalSettings.engineMode || "smart";
      globalModeBtns.forEach(btn => {
        const m = btn.getAttribute("data-gmode");
        if (m === globalMode) {
          btn.classList.add("active");
        } else {
          btn.classList.remove("active");
        }
      });

      if (globalMode === "custombg") {
        globalCustomBgRow.classList.remove("hidden");
      } else {
        globalCustomBgRow.classList.add("hidden");
      }
      globalCustomBgColor.value = globalSettings.customBgColor || "#111827";
      globalProtectImages.checked = globalSettings.protectImages !== false;

      siteBrightness.value = currentSiteCfg.brightness ?? 100;
      siteContrast.value = currentSiteCfg.contrast ?? 100;
      siteSepia.value = currentSiteCfg.sepia ?? 0;

      siteBrightnessVal.textContent = siteBrightness.value + "%";
      siteContrastVal.textContent = siteContrast.value + "%";
      siteSepiaVal.textContent = siteSepia.value + "%";

      globalBrightness.value = globalSettings.brightness ?? 100;
      globalContrast.value = globalSettings.contrast ?? 100;
      globalSepia.value = globalSettings.sepia ?? 0;

      globalBrightnessVal.textContent = globalBrightness.value + "%";
      globalContrastVal.textContent = globalContrast.value + "%";
      globalSepiaVal.textContent = globalSepia.value + "%";

      renderDisabledList(disabledSites);
    });
  }

  modeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const selectedMode = btn.getAttribute("data-mode");
      if (!currentHostname) return;

      modeBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      if (selectedMode === "custombg") {
        siteCustomBgRow.classList.remove("hidden");
      } else {
        siteCustomBgRow.classList.add("hidden");
      }

      chrome.storage.local.get(["siteSettings", "globalSettings"], (res) => {
        const siteSettings = res.siteSettings || {};
        const globalSettings = res.globalSettings || { brightness: 100, contrast: 100, sepia: 0, engineMode: "smart" };
        const existing = siteSettings[currentHostname] || globalSettings;

        siteSettings[currentHostname] = { ...existing, engineMode: selectedMode };
        chrome.storage.local.set({ siteSettings }, () => {
          notifyTabs();
        });
      });
    });
  });

  globalModeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const selectedMode = btn.getAttribute("data-gmode");
      globalModeBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      if (selectedMode === "custombg") {
        globalCustomBgRow.classList.remove("hidden");
      } else {
        globalCustomBgRow.classList.add("hidden");
      }

      chrome.storage.local.get(["globalSettings"], (res) => {
        const globalSettings = res.globalSettings || { brightness: 100, contrast: 100, sepia: 0, engineMode: "smart" };
        globalSettings.engineMode = selectedMode;
        chrome.storage.local.set({ globalSettings }, () => {
          notifyTabs();
        });
      });
    });
  });

  siteCustomBgColor.addEventListener("change", (e) => {
    if (!currentHostname) return;
    chrome.storage.local.get(["siteSettings", "globalSettings"], (res) => {
      const siteSettings = res.siteSettings || {};
      const globalSettings = res.globalSettings || {};
      const existing = siteSettings[currentHostname] || globalSettings;
      siteSettings[currentHostname] = { ...existing, customBgColor: e.target.value };
      chrome.storage.local.set({ siteSettings }, () => {
        notifyTabs();
      });
    });
  });

  siteProtectImages.addEventListener("change", (e) => {
    if (!currentHostname) return;
    chrome.storage.local.get(["siteSettings", "globalSettings"], (res) => {
      const siteSettings = res.siteSettings || {};
      const globalSettings = res.globalSettings || {};
      const existing = siteSettings[currentHostname] || globalSettings;
      siteSettings[currentHostname] = { ...existing, protectImages: e.target.checked };
      chrome.storage.local.set({ siteSettings }, () => {
        notifyTabs();
      });
    });
  });

  globalCustomBgColor.addEventListener("change", (e) => {
    chrome.storage.local.get(["globalSettings"], (res) => {
      const globalSettings = res.globalSettings || {};
      chrome.storage.local.set({ globalSettings: { ...globalSettings, customBgColor: e.target.value } }, () => {
        notifyTabs();
      });
    });
  });

  globalProtectImages.addEventListener("change", (e) => {
    chrome.storage.local.get(["globalSettings"], (res) => {
      const globalSettings = res.globalSettings || {};
      chrome.storage.local.set({ globalSettings: { ...globalSettings, protectImages: e.target.checked } }, () => {
        notifyTabs();
      });
    });
  });

  function renderDisabledList(disabledSites) {
    disabledList.innerHTML = "";
    if (disabledSites.length === 0) {
      disabledList.innerHTML = '<div class="empty-state">No websites excluded. Dark Mode is active on all pages.</div>';
      return;
    }

    disabledSites.forEach(hostname => {
      const item = document.createElement("div");
      item.className = "disabled-item";
      item.innerHTML = `
        <span class="disabled-domain">${hostname}</span>
        <button class="remove-btn" data-host="${hostname}">Enable</button>
      `;
      disabledList.appendChild(item);
    });

    disabledList.querySelectorAll(".remove-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const hostToRemove = e.target.getAttribute("data-host");
        removeDisabledSite(hostToRemove);
      });
    });
  }

  function removeDisabledSite(hostname) {
    chrome.storage.local.get(["disabledSites"], (res) => {
      let disabledSites = res.disabledSites || [];
      disabledSites = disabledSites.filter(s => s !== hostname);
      chrome.storage.local.set({ disabledSites }, () => {
        loadAndRenderSettings();
        notifyTabs();
      });
    });
  }

  globalToggle.addEventListener("change", (e) => {
    chrome.storage.local.set({ enabledGlobal: e.target.checked }, () => {
      notifyTabs();
    });
  });

  siteToggle.addEventListener("change", (e) => {
    if (!currentHostname) return;
    chrome.storage.local.get(["disabledSites"], (res) => {
      let disabledSites = res.disabledSites || [];
      if (!e.target.checked) {
        if (!disabledSites.includes(currentHostname)) {
          disabledSites.push(currentHostname);
        }
      } else {
        disabledSites = disabledSites.filter(s => s !== currentHostname);
      }
      chrome.storage.local.set({ disabledSites }, () => {
        loadAndRenderSettings();
        notifyTabs();
      });
    });
  });

  function updateSiteAdjustment() {
    if (!currentHostname) return;
    const brightness = parseInt(siteBrightness.value, 10);
    const contrast = parseInt(siteContrast.value, 10);
    const sepia = parseInt(siteSepia.value, 10);

    siteBrightnessVal.textContent = brightness + "%";
    siteContrastVal.textContent = contrast + "%";
    siteSepiaVal.textContent = sepia + "%";

    chrome.storage.local.get(["siteSettings", "globalSettings"], (res) => {
      const siteSettings = res.siteSettings || {};
      const globalSettings = res.globalSettings || {};
      const existing = siteSettings[currentHostname] || globalSettings;

      siteSettings[currentHostname] = { ...existing, brightness, contrast, sepia };
      chrome.storage.local.set({ siteSettings }, () => {
        notifyTabs();
      });
    });
  }

  siteBrightness.addEventListener("input", updateSiteAdjustment);
  siteContrast.addEventListener("input", updateSiteAdjustment);
  siteSepia.addEventListener("input", updateSiteAdjustment);

  resetSiteBtn.addEventListener("click", () => {
    if (!currentHostname) return;
    chrome.storage.local.get(["siteSettings"], (res) => {
      const siteSettings = res.siteSettings || {};
      delete siteSettings[currentHostname];
      chrome.storage.local.set({ siteSettings }, () => {
        loadAndRenderSettings();
        notifyTabs();
      });
    });
  });

  function updateGlobalAdjustment() {
    const brightness = parseInt(globalBrightness.value, 10);
    const contrast = parseInt(globalContrast.value, 10);
    const sepia = parseInt(globalSepia.value, 10);

    globalBrightnessVal.textContent = brightness + "%";
    globalContrastVal.textContent = contrast + "%";
    globalSepiaVal.textContent = sepia + "%";

    chrome.storage.local.get(["globalSettings"], (res) => {
      const globalSettings = res.globalSettings || { engineMode: "smart" };
      chrome.storage.local.set({
        globalSettings: { ...globalSettings, brightness, contrast, sepia }
      }, () => {
        notifyTabs();
      });
    });
  }

  globalBrightness.addEventListener("input", updateGlobalAdjustment);
  globalContrast.addEventListener("input", updateGlobalAdjustment);
  globalSepia.addEventListener("input", updateGlobalAdjustment);

  clearDisabledBtn.addEventListener("click", () => {
    chrome.storage.local.set({ disabledSites: [] }, () => {
      loadAndRenderSettings();
      notifyTabs();
    });
  });

  function checkSystemDarkMode() {
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (prefersDark) {
      systemStatusBox.className = "status-box success";
      systemStatusText.textContent = "System Dark Mode is detected and active on your device.";
    } else {
      systemStatusBox.className = "status-box warning";
      systemStatusText.textContent = "System Dark Mode is currently OFF on your system or browser.";
    }
  }

  openChromeSettingsBtn.addEventListener("click", () => {
    if (chrome.tabs) {
      chrome.tabs.create({ url: "chrome://settings/appearance" });
    }
  });

  function notifyTabs() {
    if (!chrome.tabs) return;
    chrome.tabs.query({}, (tabs) => {
      tabs.forEach(tab => {
        if (tab.id) {
          chrome.tabs.sendMessage(tab.id, { type: "SETTINGS_UPDATED" }).catch(() => {});
        }
      });
    });
  }
});
