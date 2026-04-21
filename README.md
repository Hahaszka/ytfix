# YouTube Auto-Continue (ytfix)

A lightweight Chrome extension that automatically resumes YouTube playback when the "Video paused. Continue watching?" prompt appears. 

Designed to work seamlessly even when the window is **minimized** or the tab is in the **background**.

## Key Features

- **Background Support**: Resumes playback even if the browser is minimized or you are focused on another window.
- **Anti-AFK Simulation**: Periodically simulates subtle activity (shifts, mouse moves) to prevent YouTube's inactivity timer from pausing the video.
- **Instant Response**: Uses `MutationObserver` and specific event listeners to click the confirmation button the moment it appears.
- **Smart Recovery**: Automatically attempts to play the video if it detection a pause event while the confirmation dialog is active.
- **Cross-Language Support**: Currently detects both "Tak" (Polish) and "Yes" (English) confirmation buttons.

## Installation

1. Clone or download this repository.
2. Open Google Chrome and navigate to `chrome://extensions/`.
3. Enable **"Developer mode"** using the toggle in the top-right corner.
4. Click the **"Load unpacked"** button in the top-left corner.
5. Select the folder containing the extension files.

## How it works

The script runs a dual-layer detection system:
1. **Event Listeners**: It intercepts `pause` events to check for dialogs immediately before the browser can "throttle" or "sleep" the tab.
2. **Periodic Checks**: Every few seconds, it scans for active "Continue watching" dialogs and handles them if found.
3. **Activity Simulation**: Every 5 minutes, it sends a heartbeat of movement to YouTube to keep the session active.

## Logs

You can monitor the extension's activity in the browser's Developer Tools console. Look for logs prefixed with `ytfix:`.
