# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Type

WeChat Miniprogram - a lightweight app running inside WeChat. Uses the glass-easel component framework.

## Development

WeChat Miniprograms do not require a build step. Development is done through the **WeChat DevTools** IDE:
- Open the project folder in DevTools
- Use the preview/test panel to run on simulator or real device
- Code changes hot-reload automatically

## Project Structure

```
├── app.js          # App entry point - handles onLaunch, global state via App()
├── app.json        # App configuration - pages list, window settings, global styles
├── app.wxss        # Global styles
├── pages/
│   ├── index/      # Main page (home)
│   └── logs/       # Logs page
├── utils/
│   └── util.js     # Utility functions (formatTime)
└── project.config.json  # DevTools project configuration
```

## Page Structure

Each page contains four files:
- `.js` - Page logic using `Page()` constructor
- `.wxml` - Template markup (similar to HTML)
- `.wxss` - Page-specific styles (CSS)
- `.json` - Page configuration

## Key APIs

- `wx.login()` - WeChat login
- `wx.getStorageSync()` / `wx.setStorageSync()` - Local storage
- `wx.getUserProfile()` - Get user info (replaces deprecated `getUserInfo`)
- `wx.navigateTo()` - Navigate between pages

## Architecture Notes

- No npm/node_modules - pure vanilla miniprogram
- Uses `require()` for module imports (CommonJS)
- `globalData` on App instance for app-wide state
- No TypeScript by default
