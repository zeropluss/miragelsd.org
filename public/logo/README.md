# Mirage LSD Logo Assets

This directory contains all logo and icon assets for the Mirage LSD portal.

## Logo Design
The Mirage LSD logo features:
- A triangular shape representing transformation and change
- Three wavy lines below representing real-time video streams
- Turquoise/teal gradient colors (#06b6d4 to #10b981)

## File Structure

### Main Logo Files
- `mirage-lsd-logo.svg` - Full logo with text (scalable vector)
- `mirage-lsd-icon.svg` - Icon only version (no text)
- `mirage-lsd-original.png` - High-resolution original logo
- `mirage-lsd-512x512.png` - Standard PWA icon size

### Platform-Specific Icons
- `favicon.ico` - Browser tab icon
- `favicon-16x16.png` - Small favicon
- `favicon-32x32.png` - Standard favicon
- `favicon-96x96.png` - Large favicon

### Android Icons
- `android-icon-36x36.png` - ldpi
- `android-icon-48x48.png` - mdpi
- `android-icon-72x72.png` - hdpi
- `android-icon-96x96.png` - xhdpi
- `android-icon-144x144.png` - xxhdpi
- `android-icon-192x192.png` - xxxhdpi

### Apple Icons
- `apple-icon-57x57.png` - iPhone iOS 6
- `apple-icon-60x60.png` - iPhone iOS 7
- `apple-icon-72x72.png` - iPad iOS 6
- `apple-icon-76x76.png` - iPad iOS 7
- `apple-icon-114x114.png` - iPhone retina iOS 6
- `apple-icon-120x120.png` - iPhone retina iOS 7
- `apple-icon-144x144.png` - iPad retina iOS 6
- `apple-icon-152x152.png` - iPad retina iOS 7
- `apple-icon-180x180.png` - iPhone 6 Plus

### Microsoft Icons
- `ms-icon-70x70.png` - Small tile
- `ms-icon-144x144.png` - Medium tile
- `ms-icon-150x150.png` - Wide tile
- `ms-icon-310x310.png` - Large tile

### Configuration Files
- `manifest.json` - PWA manifest with app metadata
- `browserconfig.xml` - Microsoft tile configuration

## Usage

### In HTML
```html
<link rel="icon" type="image/x-icon" href="/favicon.ico">
<link rel="apple-touch-icon" href="/logo/apple-icon-180x180.png">
```

### In React/Next.js
```jsx
<Image src="/logo/mirage-lsd-logo.svg" alt="Mirage LSD" width={200} height={80} />
```

## Color Palette
- Primary Gradient Start: #06b6d4 (Cyan)
- Primary Gradient End: #10b981 (Emerald)
- Theme Color: #10b981

## Notes
- All PNG icons include the Mirage LSD branding
- SVG files are preferred for scalability
- The manifest.json is configured for PWA installation
- Icons follow platform-specific guidelines for optimal display