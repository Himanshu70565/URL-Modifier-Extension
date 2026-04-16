chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  // Only run when URL actually changes
  if (changeInfo.url) {
    let originalUrl = changeInfo.url;

    // Example: Modify domain
    if (originalUrl.includes("yocket.com")) {
      let newUrl = originalUrl.replace("yocket.com", "google.com");

      if (newUrl !== originalUrl) {
        console.log("Updating URL:", originalUrl, "➡", newUrl);

        chrome.tabs.update(tabId, { url: newUrl });
      }
    }

    // Example: Add query param
    if (originalUrl.includes("test.com") && !originalUrl.includes("source=extension")) {
      let separator = originalUrl.includes("?") ? "&" : "?";
      let newUrl = originalUrl + separator + "source=extension";

      chrome.tabs.update(tabId, { url: newUrl });
    }
  }
});