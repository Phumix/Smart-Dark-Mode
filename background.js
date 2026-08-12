const DEFAULT_SETTINGS = {
  enabledGlobal: true,
  disabledSites: [],
  globalSettings: {
    brightness: 100,
    contrast: 100,
    sepia: 0
  },
  siteSettings: {}
};

chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.get(null, (data) => {
    if (Object.keys(data).length === 0) {
      chrome.storage.local.set(DEFAULT_SETTINGS);
    }
  });

  if (chrome.contextMenus) {
    chrome.contextMenus.removeAll(() => {
      chrome.contextMenus.create({
        id: "toggle-dark-mode-site",
        title: "Toggle Dark Mode for this site",
        contexts: ["page"]
      });
    });
  }
});

if (chrome.contextMenus && chrome.contextMenus.onClicked) {
  chrome.contextMenus.onClicked.addListener((info, tab) => {
    if (info.menuItemId === "toggle-dark-mode-site" && tab && tab.url && tab.id) {
      try {
        const url = new URL(tab.url);
        const hostname = url.hostname;
        if (!hostname) return;

        chrome.storage.local.get(["disabledSites"], (result) => {
          let disabledSites = result.disabledSites || [];
          if (disabledSites.includes(hostname)) {
            disabledSites = disabledSites.filter(site => site !== hostname);
          } else {
            disabledSites.push(hostname);
          }
          chrome.storage.local.set({ disabledSites }, () => {
            chrome.tabs.sendMessage(tab.id, { type: "SETTINGS_UPDATED" }).catch(() => {});
          });
        });
      } catch (e) {}
    }
  });
}

if (chrome.tabs && chrome.tabs.onActivated) {
  chrome.tabs.onActivated.addListener((activeInfo) => {
    updateBadge(activeInfo.tabId);
  });
}

if (chrome.tabs && chrome.tabs.onUpdated) {
  chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    if (changeInfo.status === "complete" && tab.active) {
      updateBadge(tabId);
    }
  });
}

function updateBadge(tabId) {
  if (!chrome.tabs || !chrome.action) return;
  chrome.tabs.get(tabId, (tab) => {
    if (chrome.runtime.lastError || !tab || !tab.url) return;
    try {
      const url = new URL(tab.url);
      const hostname = url.hostname;

      chrome.storage.local.get(["enabledGlobal", "disabledSites"], (result) => {
        const enabledGlobal = result.enabledGlobal !== false;
        const disabledSites = result.disabledSites || [];
        const isSiteDisabled = disabledSites.includes(hostname);
        const isActive = enabledGlobal && !isSiteDisabled;

        if (isActive) {
          chrome.action.setBadgeText({ text: "DARK", tabId });
          chrome.action.setBadgeBackgroundColor({ color: "#2563eb", tabId });
        } else {
          chrome.action.setBadgeText({ text: "OFF", tabId });
          chrome.action.setBadgeBackgroundColor({ color: "#64748b", tabId });
        }
      });
    } catch (e) {}
  });
}
