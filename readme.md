# URL Modifier Chrome Extension

A simple Chrome extension that updates browser URLs dynamically using the `chrome.tabs` API (Manifest v3 compatible).

---

## 🚀 Features

* Modify URLs in real-time when a tab is updated
* Replace domains or parts of a URL
* Append query parameters automatically
* Works with modern Chrome (Manifest v3)

---

## 💡 Motivation

This extension was built to solve a real-world issue.

While working at an organization, there was a problem where **time spent on certain websites was not being tracked correctly** in a time tracking system.
The issue was caused by inconsistent or unrecognized URL formats.

To solve this:

* URLs were normalized or modified at the browser level
* Ensured tracking systems received consistent URLs
* Improved accuracy without changing backend logic

---

## 📁 Project Structure

```id="j1k8zb"
url-modifier-extension/
│── manifest.json
│── background.js
```

---

## ⚙️ Installation

1. Open Chrome:

   ```
   chrome://extensions/
   ```
2. Enable **Developer Mode**
3. Click **Load Unpacked**
4. Select the project folder

---

## 🧠 How It Works

* Listens for tab URL updates
* Checks if the URL matches a condition
* Updates the tab with a modified URL

---

## 🛠️ Example Logic

```javascript id="euv6q7"
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.url) {
    let originalUrl = changeInfo.url;

    if (originalUrl.includes("example.com")) {
      let newUrl = originalUrl.replace("example.com", "google.com");

      if (newUrl !== originalUrl) {
        chrome.tabs.update(tabId, { url: newUrl });
      }
    }
  }
});
```

---

## ⚠️ Notes

* This does **not intercept network requests**
* It updates the URL at the browser level
* Prevent infinite loops by checking if the URL actually changes

---

## ✨ Use Cases

* Fix tracking inconsistencies
* Normalize URLs for internal tools
* Add query parameters automatically
* Redirect users at browser level (without webRequest)

---

## 📜 License

Free to use for learning and development.

---
