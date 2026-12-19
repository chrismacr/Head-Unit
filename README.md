# ZA001 Car Launcher

A custom automotive Android Home Launcher designed for landscape car head units, featuring a frosted-glass 3-column dashboard, live GPS speedometer, in-card map / CoMaps navigation, background media switching between NavRadio+ and Bluetooth Music, a customizable 7-icon Material dock, and built-in GitHub OTA updates.

---

## Supported Platforms & Compatibility

### Primary Target Platform
- **SoC / Hardware:** **Unisoc UIS8581A** Android car head units
- **MCU / Firmware:** **MCU ZA001** running **HCN** automotive firmware
- **Display:** Designed for **1280×720 (16:9 landscape)** displays
- **Android Version:** **Android 7.0+ (API 24+)**, optimized for **Android 10 – 13** (`minSdk 24`, `targetSdk 31`)

### Other Compatible Android Head Units
This launcher is a standard Android Home Launcher APK and also works on most other **landscape Android car head units** running **Android 7.0 or newer**, including:
- **Unisoc** UIS7862 / UIS7862S / UIS8581A / UIS8141
- **FYT / SYU / QF / Topway (TS10, TS18)**
- **Qualcomm Snapdragon** (662 / 665 / 680) and **MediaTek / Allwinner** Android head units
- **Other landscape resolutions** (such as `1024×600`, `1280×720`, and `2000×1200` — layouts scale responsively)

> **Note for non-HCN units:** Default dock shortcuts target HCN/ZA001 system apps (`com.hcn.*`), CoMaps, NavRadio+, and ZLINK5. You can remap any of the 7 bottom dock slots directly on your head unit by **long-pressing any dock icon** or **long-pressing any app in the App Drawer** to assign your unit's installed apps and choose from 49 built-in Material Icons.

### Supported Companion Apps
- **Navigation:** CoMaps (Google Play or F-Droid), plus any installed navigation app (Google Maps, Waze, etc.)
- **Radio:** NavRadio+, NavRadio Basic, or stock FM Radio (`com.hcn.autoradio`)
- **Media & Bluetooth:** Stock head unit Bluetooth Music / A2DP (`com.hcn.bluetooth`, `com.syu.bt`, `com.qf.bt`, `com.tw.bt`, `com.goodocom.gocsdk`), Spotify, YouTube Music, Poweramp, and standard Android `MediaSession` players
- **Phone Projection:** ZLINK5 (Apple CarPlay / Android Auto)

---

## Key Features

- **Two Home Layouts:** Switch between **Classic** (Speed left, Clock + BT center, Media right) and **Center Speed** (Clock + BT left, Speed center, Media right) inside **Launcher Settings**.
- **Speedometer & Navigation Card:** Live GPS speed (`km/h` or `mph`), selectable **Car**, **Truck**, **SUV**, or **Fusion** graphic, plus an in-card live map and CoMaps launch modes.
- **Shared Media Card (NavRadio+ & BT Music):** Displays live track/station metadata, album art, and an interactive audio visualizer. Swipe left/right (or tap the source badge) to switch between NavRadio+ and Bluetooth Music in the background without leaving the home screen.
- **7-Icon Customizable Bottom Dock:** Includes **49 Material Icons** for popular apps (CoMaps, NavRadio+, ZLINK, Spotify, YouTube, YouTube Music, Google Maps, Waze, Poweramp, Netflix, Chrome, Play Store, and more).
- **Launcher Options in App Drawer:** Open **Launcher Options** from the App Drawer (or long-press it to pin it to the bottom bar) to change units, layouts, color themes, car graphic, dock icons, and check for updates.
- **Built-In GitHub OTA Updates:** Download and install new signed releases directly from **Launcher Settings → Check GitHub for Update**, with automatic cleanup of old update APKs after installation.

---

## Installing on Your Head Unit

1. Go to the **Releases** tab of this repository and download the latest `ZA001_Car_Launcher-v*.apk`.
2. Copy the APK to a USB drive (or install via Wi-Fi ADB with `adb install -r ZA001_Car_Launcher-v*.apk`) and install it on your head unit.
3. Open **Launcher Options** from the App Drawer to:
   - Grant **Media Access** (Notification Listener) so live BT Music & NavRadio+ track info and background switching work.
   - Set as **Default Home** launcher.
4. Future updates can be installed directly over the air from **Launcher Settings → Check GitHub for Update**.

---

## Automated APK Builds (GitHub Actions)

Every push to `main` (or manual trigger under **Actions → Build Versioned Launcher APK**) automatically exports the Android Kotlin project, signs the release APK with a consistent signing key for seamless in-place updates, and publishes a versioned GitHub Release with SHA-256 checksums.
