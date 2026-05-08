# TMS App Install Setup Notes

This project is set up as a PWA so it can be installed on mobile and desktop like an app.

## Main Files

- `index.html`
- `public/manifest.webmanifest`
- `public/sw.js`
- `src/index.tsx`
- `src/pages/Home.tsx`

## What Each File Does

### `index.html`

- Links the app manifest
- Sets the theme color
- Loads the React app

### `public/manifest.webmanifest`

- Defines the app name
- Defines the app icon
- Defines the start page
- Sets `display: standalone` so it opens like an app

### `public/sw.js`

- Registers the service worker cache
- Helps the app load faster
- Gives basic offline support

### `src/index.tsx`

- Registers the service worker in the browser

### `src/pages/Home.tsx`

- Handles the install prompt
- Shows `Install App` or `Download App`
- Starts the download/install flow

## How It Works

1. The browser reads the manifest from `index.html`.
2. The service worker is registered from `src/index.tsx`.
3. The service worker caches the app shell from `public/sw.js`.
4. The Home page listens for `beforeinstallprompt`.
5. If install is available, the button shows install flow.
6. If install is not available, the button downloads a launcher file.

## App Name

- `TMS Multi-Campus Portal System`

## Important Note

- This is a PWA setup, not a real Android APK.
- It can be installed on mobile and desktop browsers that support PWA install.
- For a true APK, an Android wrapper like Capacitor would be needed later.

