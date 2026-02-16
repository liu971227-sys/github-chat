# github-chat

[![Boss Bounty Badge](https://img.shields.io/endpoint.svg?url=https://api.boss.dev/badge/enabled/inquid/github-chat)](https://www.boss.dev/issues/repo/inquid/github-chat)

Chat to the github owner, so you can ask questions or discuss something instead of only creating, issues.

## Chrome extension mode

This repository now includes a minimal Chrome Extension (Manifest V3) that:

- injects only on `https://github.com/*`
- adds a toggle button in the lower-right corner
- shows/hides the chat in an iframe panel

### Load locally in Chrome

1. Open `chrome://extensions`
2. Enable **Developer mode**
3. Click **Load unpacked**
4. Select this project folder

### Files

- `manifest.json` - extension manifest and GitHub domain match
- `extension/content-script.js` - adds toggle button + iframe panel
- `extension/content-style.css` - extension UI styles

## Notes on implementation choice

For this first implementation, the extension uses an iframe (`index.html`) to reuse the existing chat UI.
