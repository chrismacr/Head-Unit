import { ZipFileEntry } from './zipBuilder';

export type LauncherThemeId =
  | 'stock-photo-indigo'
  | 'stock-za001-blue'
  | 'stock-carbon-cyan'
  | 'stock-oem-amber'
  | 'stock-oem-emerald'
  | 'stock-oem-red'
  | 'custom-stock';

export type SpeedUnit = 'KMH' | 'MPH';
export type CoMapsPackage = 'app.comaps.google' | 'app.comaps.fdroid';
export type RadioPackage =
  | 'com.navimods.radio'
  | 'com.navimods.radio.basic'
  | 'com.hcn.autoradio';
export type LeftCardMode = 'speedometer-road' | 'comaps-map';
export type MiddleCardMode = 'bt-status' | 'navradio-widget';

export interface LauncherPalette {
  background: string;
  bgGradientStart: string;
  bgGradientEnd: string;
  dockBg: string;
  cardBg: string;
  surfaceAlt: string;
  border: string;
  accent: string;
  accentSoft: string;
  accentText: string;
  textPrimary: string;
  textSecondary: string;
}

export interface LauncherThemePreset {
  id: Exclude<LauncherThemeId, 'custom-stock'>;
  name: string;
  subtitle: string;
  palette: LauncherPalette;
}

export type DockIconKey =
  | 'navigation'
  | 'bluetooth'
  | 'apps'
  | 'settings'
  | 'radio'
  | 'music'
  | 'video'
  | 'phone'
  | 'carlink'
  | 'equalizer';

export interface DockSlotConfig {
  slotIndex: number;
  presetId: string;
  label: string;
  packageName: string;
  iconKey: DockIconKey;
  actionType: 'app' | 'comaps' | 'drawer';
}

export interface DockAppPreset {
  id: string;
  label: string;
  packageName: string;
  iconKey: DockIconKey;
  actionType: 'app' | 'comaps' | 'drawer';
}

export const DOCK_APP_PRESETS: DockAppPreset[] = [
  {
    id: 'comaps',
    label: 'CoMaps Navigation',
    packageName: 'app.comaps.google',
    iconKey: 'navigation',
    actionType: 'comaps',
  },
  {
    id: 'bt-music',
    label: 'Bluetooth / BT Music',
    packageName: 'com.hcn.bluetooth',
    iconKey: 'bluetooth',
    actionType: 'app',
  },
  {
    id: 'all-apps',
    label: 'All Apps Drawer',
    packageName: '__APP_DRAWER__',
    iconKey: 'apps',
    actionType: 'drawer',
  },
  {
    id: 'car-settings',
    label: 'Car Settings',
    packageName: 'com.hcn.autosetting',
    iconKey: 'settings',
    actionType: 'app',
  },
  {
    id: 'navradio-plus',
    label: 'NavRadio+',
    packageName: 'com.navimods.radio',
    iconKey: 'radio',
    actionType: 'app',
  },
  {
    id: 'navradio-basic',
    label: 'NavRadio Basic',
    packageName: 'com.navimods.radio.basic',
    iconKey: 'radio',
    actionType: 'app',
  },
  {
    id: 'spotify',
    label: 'Spotify / Music',
    packageName: 'com.spotify.music',
    iconKey: 'music',
    actionType: 'app',
  },
  {
    id: 'poweramp',
    label: 'Poweramp',
    packageName: 'com.maxmpz.audioplayer',
    iconKey: 'music',
    actionType: 'app',
  },
  {
    id: 'yt-music',
    label: 'YouTube Music',
    packageName: 'com.google.android.apps.youtube.music',
    iconKey: 'music',
    actionType: 'app',
  },
  {
    id: 'video-player',
    label: 'Video / Media Player',
    packageName: 'com.hcn.video',
    iconKey: 'video',
    actionType: 'app',
  },
  {
    id: 'zlink',
    label: 'ZLINK5 (CarPlay / AA)',
    packageName: 'com.zjinnova.zlink',
    iconKey: 'carlink',
    actionType: 'app',
  },
  {
    id: 'phone',
    label: 'Bluetooth Phone',
    packageName: 'com.hcn.phone',
    iconKey: 'phone',
    actionType: 'app',
  },
  {
    id: 'dsp-eq',
    label: 'DSP / Equalizer',
    packageName: 'com.hcn.eq',
    iconKey: 'equalizer',
    actionType: 'app',
  },
  {
    id: 'custom',
    label: 'Custom Package Name...',
    packageName: 'com.example.app',
    iconKey: 'music',
    actionType: 'app',
  },
];

// Matches the exact 7-icon bottom dock in the user's stock head unit photo
export const DEFAULT_DOCK_SLOTS: DockSlotConfig[] = [
  {
    slotIndex: 0,
    presetId: 'comaps',
    label: 'CoMaps Navigation',
    packageName: 'app.comaps.google',
    iconKey: 'navigation',
    actionType: 'comaps',
  },
  {
    slotIndex: 1,
    presetId: 'bt-music',
    label: 'Bluetooth',
    packageName: 'com.hcn.bluetooth',
    iconKey: 'bluetooth',
    actionType: 'app',
  },
  {
    slotIndex: 2,
    presetId: 'all-apps',
    label: 'All Apps Drawer',
    packageName: '__APP_DRAWER__',
    iconKey: 'apps',
    actionType: 'drawer',
  },
  {
    slotIndex: 3,
    presetId: 'car-settings',
    label: 'Car Settings',
    packageName: 'com.hcn.autosetting',
    iconKey: 'settings',
    actionType: 'app',
  },
  {
    slotIndex: 4,
    presetId: 'navradio-plus',
    label: 'NavRadio+',
    packageName: 'com.navimods.radio',
    iconKey: 'radio',
    actionType: 'app',
  },
  {
    slotIndex: 5,
    presetId: 'spotify',
    label: 'Music',
    packageName: 'com.spotify.music',
    iconKey: 'music',
    actionType: 'app',
  },
  {
    slotIndex: 6,
    presetId: 'video-player',
    label: 'Video',
    packageName: 'com.hcn.video',
    iconKey: 'video',
    actionType: 'app',
  },
];

export interface LauncherProjectConfig {
  appName: string;
  packageId: string;
  resolutionWidth: number;
  resolutionHeight: number;
  themeId: LauncherThemeId;
  palette: LauncherPalette;
  leftCardMode: LeftCardMode;
  middleCardMode: MiddleCardMode;
  speedUnit: SpeedUnit;
  comapsPackage: CoMapsPackage;
  radioPackage: RadioPackage;
  enableAlbumArtLookup: boolean;
  includeHcnReceptionPermission: boolean;
  githubRepo?: string;
  dockSlots: DockSlotConfig[];
}

export const STOCK_THEME_PRESETS: LauncherThemePreset[] = [
  {
    id: 'stock-photo-indigo',
    name: 'Stock Cobalt Violet (Your Photo)',
    subtitle: 'Exact luminous blue-indigo-violet frosted glass theme from your unit',
    palette: {
      background: '#27337A',
      bgGradientStart: '#2A4094',
      bgGradientEnd: '#4A43A8',
      dockBg: '#222C6B',
      cardBg: '#3D50A6',
      surfaceAlt: '#4E62BD',
      border: '#8EA2F2',
      accent: '#38B6FF',
      accentSoft: '#3A58B8',
      accentText: '#1E3178',
      textPrimary: '#FFFFFF',
      textSecondary: '#DCE6FF',
    },
  },
  {
    id: 'stock-za001-blue',
    name: 'Stock ZA001 Midnight Blue',
    subtitle: 'Deep night-drive navy-black + electric cyan',
    palette: {
      background: '#081021',
      bgGradientStart: '#0A1633',
      bgGradientEnd: '#14224A',
      dockBg: '#0B1326',
      cardBg: '#12203E',
      surfaceAlt: '#1B2E56',
      border: '#2E4A80',
      accent: '#00B4FF',
      accentSoft: '#0D3358',
      accentText: '#051221',
      textPrimary: '#F8FAFC',
      textSecondary: '#A8BFE0',
    },
  },
  {
    id: 'stock-carbon-cyan',
    name: 'Stock Carbon & Cyan',
    subtitle: 'Pitch carbon black + smoked graphite + icy cyan',
    palette: {
      background: '#090B10',
      bgGradientStart: '#0D1018',
      bgGradientEnd: '#151B28',
      dockBg: '#0F131C',
      cardBg: '#171C28',
      surfaceAlt: '#22293A',
      border: '#35405A',
      accent: '#18C4FF',
      accentSoft: '#103144',
      accentText: '#060A0E',
      textPrimary: '#F8FAFC',
      textSecondary: '#A6B0C3',
    },
  },
  {
    id: 'stock-oem-amber',
    name: 'OEM Cockpit Amber',
    subtitle: 'Dark charcoal + warm instrument amber',
    palette: {
      background: '#0D0E12',
      bgGradientStart: '#14151C',
      bgGradientEnd: '#201B16',
      dockBg: '#13141A',
      cardBg: '#1A1C24',
      surfaceAlt: '#262936',
      border: '#423D37',
      accent: '#F59E0B',
      accentSoft: '#38270D',
      accentText: '#0D0E12',
      textPrimary: '#F8FAFC',
      textSecondary: '#C2B9A8',
    },
  },
  {
    id: 'stock-oem-emerald',
    name: 'OEM Night Emerald',
    subtitle: 'Deep teal-slate + night-drive emerald',
    palette: {
      background: '#081210',
      bgGradientStart: '#0B1D19',
      bgGradientEnd: '#122923',
      dockBg: '#0B1714',
      cardBg: '#122620',
      surfaceAlt: '#1B3830',
      border: '#2D584B',
      accent: '#10B981',
      accentSoft: '#0D3326',
      accentText: '#06140F',
      textPrimary: '#F8FAFC',
      textSecondary: '#9EC4B8',
    },
  },
  {
    id: 'stock-oem-red',
    name: 'OEM Sport Cluster Red',
    subtitle: 'Carbon obsidian + crimson cluster glow',
    palette: {
      background: '#110A0D',
      bgGradientStart: '#1D0F16',
      bgGradientEnd: '#2B141E',
      dockBg: '#160D11',
      cardBg: '#22141B',
      surfaceAlt: '#331D27',
      border: '#573142',
      accent: '#F43F5E',
      accentSoft: '#3D1320',
      accentText: '#FFFFFF',
      textPrimary: '#F8FAFC',
      textSecondary: '#D6B0BD',
    },
  },
];

export const DEFAULT_STOCK_PALETTE: LauncherPalette =
  STOCK_THEME_PRESETS[0].palette;

function clampByte(n: number): number {
  return Math.max(0, Math.min(255, Math.round(n)));
}

export function normalizeHex(input: string, fallback = '#27337A'): string {
  const cleaned = input.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return `#${cleaned.toUpperCase()}`;
  }
  if (/^[0-9a-fA-F]{8}$/.test(cleaned)) {
    return `#${cleaned.slice(2).toUpperCase()}`;
  }
  if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
    const [r, g, b] = cleaned.split('');
    return `#${r}${r}${g}${g}${b}${b}`.toUpperCase();
  }
  return fallback;
}

function hexToRgb(hex: string): [number, number, number] {
  const norm = normalizeHex(hex).slice(1);
  return [
    parseInt(norm.slice(0, 2), 16),
    parseInt(norm.slice(2, 4), 16),
    parseInt(norm.slice(4, 6), 16),
  ];
}

function rgbToHex(r: number, g: number, b: number): string {
  const toPart = (v: number) => clampByte(v).toString(16).padStart(2, '0');
  return `#${toPart(r)}${toPart(g)}${toPart(b)}`.toUpperCase();
}

function mixHex(hexA: string, hexB: string, ratioB: number): string {
  const [r1, g1, b1] = hexToRgb(hexA);
  const [r2, g2, b2] = hexToRgb(hexB);
  const t = Math.max(0, Math.min(1, ratioB));
  return rgbToHex(r1 + (r2 - r1) * t, g1 + (g2 - g1) * t, b1 + (b2 - b1) * t);
}

export function getContrastTextHex(bgHex: string): string {
  const [r, g, b] = hexToRgb(bgHex);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.58 ? '#121B42' : '#FFFFFF';
}

export function derivePaletteFromCoreColors(core: {
  background: string;
  dockBg: string;
  cardBg: string;
  surfaceAlt?: string;
  accent: string;
}): LauncherPalette {
  const background = normalizeHex(core.background, '#27337A');
  const dockBg = normalizeHex(core.dockBg, '#222C6B');
  const cardBg = normalizeHex(core.cardBg, '#3D50A6');
  const accent = normalizeHex(core.accent, '#38B6FF');
  const surfaceAlt = core.surfaceAlt
    ? normalizeHex(core.surfaceAlt, '#4E62BD')
    : mixHex(cardBg, '#FFFFFF', 0.12);
  const border = mixHex(surfaceAlt, '#FFFFFF', 0.25);
  const accentSoft = mixHex(cardBg, accent, 0.28);
  const accentText = getContrastTextHex(accent);
  const isLightTheme = getContrastTextHex(background) === '#121B42';

  return {
    background,
    bgGradientStart: mixHex(background, accent, 0.12),
    bgGradientEnd: mixHex(background, cardBg, 0.45),
    dockBg,
    cardBg,
    surfaceAlt,
    border,
    accent,
    accentSoft,
    accentText,
    textPrimary: isLightTheme ? '#0F172A' : '#FFFFFF',
    textSecondary: isLightTheme ? '#334155' : '#DCE6FF',
  };
}

export function parseAndroidColorsXml(
  xmlText: string
): LauncherPalette | null {
  const matches = Array.from(
    xmlText.matchAll(
      /<color\s+name="([^"]+)"\s*>\s*(#[0-9a-fA-F]{3,8})\s*<\/color>/gi
    )
  );
  if (matches.length === 0) return null;

  const entries = matches.map((m) => ({
    name: m[1].toLowerCase(),
    hex: normalizeHex(m[2]),
  }));

  const findByKeys = (keys: string[]): string | undefined => {
    for (const k of keys) {
      const hit = entries.find((e) => e.name.includes(k));
      if (hit) return hit.hex;
    }
    return undefined;
  };

  const withMetrics = entries.map((e) => {
    const [r, g, b] = hexToRgb(e.hex);
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const sat = max === 0 ? 0 : (max - min) / max;
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return { ...e, sat, lum };
  });

  const darkest = [...withMetrics].sort((a, b) => a.lum - b.lum)[0]?.hex;
  const midDark =
    withMetrics
      .filter((c) => c.lum >= 0.1 && c.lum <= 0.4)
      .sort((a, b) => a.lum - b.lum)[0]?.hex ||
    (darkest ? mixHex(darkest, '#FFFFFF', 0.12) : '#3D50A6');
  const vibrant = [...withMetrics]
    .filter((c) => c.sat > 0.35 && c.lum > 0.25 && c.lum < 0.88)
    .sort((a, b) => b.sat - a.sat)[0]?.hex;

  const background =
    findByKeys([
      'window_bg',
      'windowbackground',
      'launcher_bg',
      'main_bg',
      'background',
      'bg_color',
    ]) ||
    darkest ||
    '#27337A';
  const dockBg =
    findByKeys(['dock', 'hotseat', 'sidebar', 'nav_bar', 'toolbar', 'panel']) ||
    mixHex(background, '#000000', 0.12);
  const cardBg =
    findByKeys(['card', 'widget', 'surface', 'item_bg', 'tile']) || midDark;
  const accent =
    findByKeys([
      'coloraccent',
      'accent',
      'colorprimary',
      'highlight',
      'theme_color',
      'active',
      'selected',
    ]) ||
    vibrant ||
    '#38B6FF';

  return derivePaletteFromCoreColors({ background, dockBg, cardBg, accent });
}

function vectorDrawableXml(pathData: string, tintHex = '#FFFFFF'): string {
  return `<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="30dp"
    android:height="30dp"
    android:viewportWidth="24"
    android:viewportHeight="24">
    <path
        android:fillColor="${tintHex}"
        android:pathData="${pathData}" />
</vector>
`;
}

function getAndroidDrawableName(iconKey: DockIconKey): string {
  return `ic_dock_${iconKey}`;
}

export function generateAndroidLauncherProject(
  cfg: LauncherProjectConfig
): ZipFileEntry[] {
  const palette = cfg.palette || DEFAULT_STOCK_PALETTE;
  const pkgPath = cfg.packageId.replace(/\./g, '/');
  const slots = cfg.dockSlots.length === 7 ? cfg.dockSlots : DEFAULT_DOCK_SLOTS;

  // CoMaps freeform left-card rect bounds on 1280x720 (35% left card, above 72dp bottom dock)
  const freeformLeftPx = 20;
  const freeformTopPx = 56;
  const freeformRightPx = Math.round(cfg.resolutionWidth * 0.36);
  const freeformBottomPx = cfg.resolutionHeight - 92;

  const kotlinDockDefaults = slots
    .map((s) => {
      const resolvedPkg =
        s.actionType === 'comaps'
          ? cfg.comapsPackage
          : s.actionType === 'drawer'
          ? '__APP_DRAWER__'
          : s.packageName.trim() || 'com.android.settings';
      return `        DockSlotDefault(${s.slotIndex}, "${resolvedPkg}", R.drawable.${getAndroidDrawableName(
        s.iconKey
      )}, ${s.actionType === 'comaps'}, ${s.actionType === 'drawer'})`;
    })
    .join(',\n');

  const queryPackages = Array.from(
    new Set([
      cfg.comapsPackage,
      'app.comaps.google',
      'app.comaps.fdroid',
      cfg.radioPackage,
      'com.navimods.radio',
      'com.navimods.radio.basic',
      'com.hcn.autoradio',
      'com.hcn.bluetooth',
      'com.hcn.autosetting',
      'com.hcn.video',
      'com.zjinnova.zlink',
      ...slots
        .map((s) => s.packageName)
        .filter((p) => p && !p.startsWith('__')),
    ])
  );

  const safeApkPrefix = cfg.appName.replace(/[^a-zA-Z0-9_-]/g, '_');

  const githubWorkflowYml = `name: Build Versioned Launcher APK

on:
  push:
    branches: [ main, master ]
    tags: [ 'v*' ]
  workflow_dispatch:
    inputs:
      version_name:
        description: 'Custom version (e.g. 1.2.0 — leave blank for auto 1.0.<run_number>)'
        required: false
        default: ''
      create_release:
        description: 'Publish versioned GitHub Release with APK attached'
        type: boolean
        default: true

permissions:
  contents: write

jobs:
  build-apk:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Resolve APK version
        id: version
        shell: bash
        run: |
          if [[ "\${{ github.ref }}" == refs/tags/v* ]]; then
            RAW_VER="\${GITHUB_REF#refs/tags/v}"
          elif [[ -n "\${{ github.event.inputs.version_name }}" ]]; then
            RAW_VER="\${{ github.event.inputs.version_name }}"
            RAW_VER="\${RAW_VER#v}"
          else
            RAW_VER="1.0.\${{ github.run_number }}"
          fi
          RUN_NUM="\${{ github.run_number }}"
          if [[ -z "\$RUN_NUM" || "\$RUN_NUM" -lt 1 ]]; then
            RUN_NUM=1
          fi
          VERSION_CODE=\$((100 + RUN_NUM))
          echo "version_name=\$RAW_VER" >> "\$GITHUB_OUTPUT"
          echo "version_tag=v\$RAW_VER" >> "\$GITHUB_OUTPUT"
          echo "version_code=\$VERSION_CODE" >> "\$GITHUB_OUTPUT"
          echo "apk_filename=${safeApkPrefix}-v\${RAW_VER}.apk" >> "\$GITHUB_OUTPUT"

      - name: Set up JDK 17
        uses: actions/setup-java@v4
        with:
          java-version: '17'
          distribution: 'temurin'

      - name: Setup Gradle
        uses: gradle/actions/setup-gradle@v4
        with:
          gradle-version: '8.7'

      - name: Build Signed Versioned Installable APK
        run: >
          gradle assembleRelease --stacktrace
          -PversionCode=\${{ steps.version.outputs.version_code }}
          -PversionName=\${{ steps.version.outputs.version_name }}
          -PgithubRepo=\${{ github.repository }}

      - name: Package Versioned APK & SHA-256 Checksum
        shell: bash
        run: |
          mkdir -p dist-apk
          APK_OUT="dist-apk/\${{ steps.version.outputs.apk_filename }}"
          cp app/build/outputs/apk/release/app-release.apk "\$APK_OUT"
          (cd dist-apk && sha256sum "\${{ steps.version.outputs.apk_filename }}" > "\${{ steps.version.outputs.apk_filename }}.sha256")
          ls -lh dist-apk/

      - name: Upload Versioned APK Artifact
        uses: actions/upload-artifact@v4
        with:
          name: ${safeApkPrefix}-\${{ steps.version.outputs.version_tag }}
          path: dist-apk/*

      - name: Create Versioned GitHub Release
        if: \${{ startsWith(github.ref, 'refs/tags/v') || github.event_name == 'push' || github.event.inputs.create_release == 'true' }}
        uses: softprops/action-gh-release@v2
        with:
          tag_name: \${{ steps.version.outputs.version_tag }}
          name: "${cfg.appName} \${{ steps.version.outputs.version_tag }}"
          make_latest: true
          body: |
            Automated build for **${cfg.appName}** (\`1280x720\`, Unisoc UIS8581A / MCU ZA001).

            - **Version:** \`\${{ steps.version.outputs.version_name }}\` (versionCode \`\${{ steps.version.outputs.version_code }}\`)
            - **Install:** Download \`\${{ steps.version.outputs.apk_filename }}\` below and sideload onto your head unit via USB drive or \`adb install -r\`.
          files: |
            dist-apk/\${{ steps.version.outputs.apk_filename }}
            dist-apk/\${{ steps.version.outputs.apk_filename }}.sha256
`;

  const settingsGradle = `pluginManagement {
    repositories {
        google()
        mavenCentral()
        gradlePluginPortal()
    }
}
dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
    }
}
rootProject.name = "${cfg.appName.replace(/[^a-zA-Z0-9_ -]/g, '')}"
include(":app")
`;

  const rootBuildGradle = `plugins {
    id("com.android.application") version "8.5.2" apply false
    id("org.jetbrains.kotlin.android") version "1.9.24" apply false
}
`;

  const gradleProperties = `org.gradle.jvmargs=-Xmx2048m -Dfile.encoding=UTF-8
android.useAndroidX=true
kotlin.code.style=official
android.nonTransitiveRClass=true
`;

  const appBuildGradle = `plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "${cfg.packageId}"
    compileSdk = 34

    defaultConfig {
        applicationId = "${cfg.packageId}"
        minSdk = 24
        targetSdk = 31
        versionCode = (project.findProperty("versionCode") as String?)?.toIntOrNull()
            ?: System.getenv("VERSION_CODE")?.toIntOrNull()
            ?: 100
        versionName = (project.findProperty("versionName") as String?)
            ?: System.getenv("VERSION_NAME")
            ?: "1.0.0"
        val githubRepoValue = (project.findProperty("githubRepo") as String?)
            ?: System.getenv("GITHUB_REPOSITORY")
            ?: "${(cfg.githubRepo || '').replace(/"/g, '')}"
        resValue("string", "github_repo", githubRepoValue)
    }

    val launcherKeystore = file("za001-launcher.p12")
    if (launcherKeystore.exists()) {
        signingConfigs {
            create("launcher") {
                storeFile = launcherKeystore
                storeType = "PKCS12"
                storePassword = System.getenv("KEYSTORE_PASSWORD") ?: "za001fusion"
                keyAlias = System.getenv("KEY_ALIAS") ?: "za001launcher"
                keyPassword = System.getenv("KEY_PASSWORD") ?: "za001fusion"
                enableV1Signing = true
                enableV2Signing = true
            }
        }
    }

    buildTypes {
        getByName("debug") {
            if (launcherKeystore.exists()) {
                signingConfig = signingConfigs.getByName("launcher")
            }
        }
        getByName("release") {
            isMinifyEnabled = false
            signingConfig = if (launcherKeystore.exists()) {
                signingConfigs.getByName("launcher")
            } else {
                signingConfigs.getByName("debug")
            }
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    kotlinOptions {
        jvmTarget = "17"
    }

    lint {
        checkReleaseBuilds = false
        abortOnError = false
    }
}

dependencies {
    implementation("androidx.core:core-ktx:1.13.1")
    implementation("androidx.appcompat:appcompat:1.7.0")
    implementation("com.google.android.material:material:1.12.0")
    implementation("androidx.recyclerview:recyclerview:1.3.2")
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-android:1.8.1")
    implementation("org.osmdroid:osmdroid-android:6.1.18")
}
`;

  const androidManifest = `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android">

    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
    <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
    <uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
    <uses-permission android:name="android.permission.RECEIVE_BOOT_COMPLETED" />
    <uses-permission android:name="android.permission.QUERY_ALL_PACKAGES" />
    <uses-permission android:name="android.permission.REQUEST_INSTALL_PACKAGES" />
    ${
      cfg.includeHcnReceptionPermission
        ? `<uses-permission android:name="media.permission.ACCESS_RECEPTION_SERVICE" />`
        : ''
    }

    <queries>
${queryPackages.map((p) => `        <package android:name="${p}" />`).join('\n')}
        <intent>
            <action android:name="android.intent.action.MAIN" />
            <category android:name="android.intent.category.LAUNCHER" />
        </intent>
    </queries>

    <application
        android:allowBackup="true"
        android:hardwareAccelerated="true"
        android:icon="@mipmap/ic_launcher"
        android:label="${cfg.appName}"
        android:supportsRtl="true"
        android:theme="@style/Theme.ZA001CarLauncher">

        <activity
            android:name=".MainActivity"
            android:clearTaskOnLaunch="true"
            android:configChanges="orientation|screenSize|keyboardHidden|uiMode|navigation"
            android:exported="true"
            android:launchMode="singleTask"
            android:resizeableActivity="true"
            android:screenOrientation="sensorLandscape"
            android:stateNotNeeded="true">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.HOME" />
                <category android:name="android.intent.category.DEFAULT" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>

        <service
            android:name=".MediaMonitorService"
            android:exported="true"
            android:label="${cfg.appName} Media &amp; BT Listener"
            android:permission="android.permission.BIND_NOTIFICATION_LISTENER_SERVICE">
            <intent-filter>
                <action android:name="android.service.notification.NotificationListenerService" />
            </intent-filter>
        </service>

        <provider
            android:name="androidx.core.content.FileProvider"
            android:authorities="${cfg.packageId}.fileprovider"
            android:exported="false"
            android:grantUriPermissions="true">
            <meta-data
                android:name="android.support.FILE_PROVIDER_PATHS"
                android:resource="@xml/update_file_paths" />
        </provider>
    </application>
</manifest>
`;

  const updateFilePathsXml = `<?xml version="1.0" encoding="utf-8"?>
<paths>
    <cache-path name="updates" path="updates/" />
    <external-cache-path name="ext_updates" path="updates/" />
</paths>
`;

  const launcherUpdaterKt = `package ${cfg.packageId}

import android.app.Activity
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.provider.Settings
import androidx.core.content.FileProvider
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import org.json.JSONObject
import java.io.File
import java.io.FileOutputStream
import java.net.HttpURLConnection
import java.net.URL

data class ReleaseInfo(
    val tagName: String,
    val versionName: String,
    val apkUrl: String,
    val apkName: String,
    val releaseNotes: String
)

object LauncherUpdater {

    fun normalizeRepo(raw: String): String {
        return raw.trim()
            .removePrefix("https://github.com/")
            .removePrefix("http://github.com/")
            .removeSuffix(".git")
            .trim('/')
    }

    fun isNewerVersion(remoteVersion: String, currentVersion: String): Boolean {
        val rParts = remoteVersion.trim().removePrefix("v").split('.').map {
            it.takeWhile { ch -> ch.isDigit() }.toIntOrNull() ?: 0
        }
        val cParts = currentVersion.trim().removePrefix("v").split('.').map {
            it.takeWhile { ch -> ch.isDigit() }.toIntOrNull() ?: 0
        }
        val maxLen = maxOf(rParts.size, cParts.size)
        for (i in 0 until maxLen) {
            val r = rParts.getOrElse(i) { 0 }
            val c = cParts.getOrElse(i) { 0 }
            if (r != c) return r > c
        }
        return false
    }

    suspend fun fetchLatestRelease(repoInput: String): Result<ReleaseInfo> = withContext(Dispatchers.IO) {
        try {
            val repo = normalizeRepo(repoInput)
            if (!repo.contains('/')) {
                return@withContext Result.failure(IllegalArgumentException("Use format: username/repository"))
            }
            val apiUrl = "https://api.github.com/repos/\$repo/releases/latest"
            val conn = (URL(apiUrl).openConnection() as HttpURLConnection).apply {
                requestMethod = "GET"
                connectTimeout = 10000
                readTimeout = 10000
                setRequestProperty("Accept", "application/vnd.github+json")
                setRequestProperty("User-Agent", "ZA001CarLauncher-Updater")
            }
            val code = conn.responseCode
            if (code == 404) {
                return@withContext Result.failure(Exception("No published GitHub release found for \$repo."))
            }
            if (code != 200) {
                return@withContext Result.failure(Exception("GitHub returned HTTP \$code."))
            }
            val body = conn.inputStream.bufferedReader().use { it.readText() }
            val json = JSONObject(body)
            val tagName = json.optString("tag_name", "").ifBlank { "v1.0.0" }
            val versionName = tagName.removePrefix("v")
            val notes = json.optString("body", "").take(400)
            val assets = json.optJSONArray("assets")
            var apkUrl = ""
            var apkName = "launcher-update.apk"
            if (assets != null) {
                for (i in 0 until assets.length()) {
                    val asset = assets.getJSONObject(i)
                    val name = asset.optString("name", "")
                    if (name.endsWith(".apk", ignoreCase = true)) {
                        apkUrl = asset.optString("browser_download_url", "")
                        apkName = name
                        break
                    }
                }
            }
            if (apkUrl.isBlank()) {
                return@withContext Result.failure(Exception("Latest release \$tagName has no .apk asset attached."))
            }
            Result.success(ReleaseInfo(tagName, versionName, apkUrl, apkName, notes))
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    suspend fun downloadApk(
        context: Context,
        downloadUrl: String,
        onProgress: (Int) -> Unit
    ): Result<File> = withContext(Dispatchers.IO) {
        try {
            var currentUrl = downloadUrl
            var conn: HttpURLConnection? = null
            var redirects = 0
            while (redirects < 6) {
                val c = (URL(currentUrl).openConnection() as HttpURLConnection).apply {
                    instanceFollowRedirects = false
                    connectTimeout = 15000
                    readTimeout = 30000
                    setRequestProperty("User-Agent", "ZA001CarLauncher-Updater")
                }
                val status = c.responseCode
                if (status in 301..308) {
                    val loc = c.getHeaderField("Location") ?: break
                    c.disconnect()
                    currentUrl = URL(URL(currentUrl), loc).toString()
                    redirects++
                } else {
                    conn = c
                    break
                }
            }
            val activeConn = conn ?: return@withContext Result.failure(Exception("Too many redirects while downloading APK."))
            if (activeConn.responseCode != 200) {
                return@withContext Result.failure(Exception("Download failed (HTTP \${activeConn.responseCode})."))
            }

            val totalBytes = activeConn.contentLengthLong
            val dir = File(context.externalCacheDir ?: context.cacheDir, "updates").apply { mkdirs() }
            val outFile = File(dir, "launcher-update.apk")
            if (outFile.exists()) outFile.delete()

            activeConn.inputStream.use { input ->
                FileOutputStream(outFile).use { output ->
                    val buf = ByteArray(16384)
                    var downloaded = 0L
                    var lastPct = -1
                    while (true) {
                        val read = input.read(buf)
                        if (read == -1) break
                        output.write(buf, 0, read)
                        downloaded += read
                        if (totalBytes > 0) {
                            val pct = ((downloaded * 100L) / totalBytes).toInt().coerceIn(0, 100)
                            if (pct != lastPct) {
                                lastPct = pct
                                onProgress(pct)
                            }
                        }
                    }
                    output.flush()
                }
            }
            onProgress(100)
            Result.success(outFile)
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    fun installApk(activity: Activity, apkFile: File): Boolean {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O &&
            !activity.packageManager.canRequestPackageInstalls()
        ) {
            val permIntent = Intent(
                Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                Uri.parse("package:\${activity.packageName}")
            ).apply {
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            }
            try {
                activity.startActivity(permIntent)
            } catch (_: Exception) {
            }
            return false
        }

        val apkUri = FileProvider.getUriForFile(
            activity,
            "\${activity.packageName}.fileprovider",
            apkFile
        )
        val installIntent = Intent(Intent.ACTION_VIEW).apply {
            setDataAndType(apkUri, "application/vnd.android.package-archive")
            addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_ACTIVITY_NEW_TASK)
        }
        activity.startActivity(installIntent)
        return true
    }
}
`;

  const albumArtFetcherKt = `package ${cfg.packageId}

import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import org.json.JSONObject
import java.io.File
import java.io.FileOutputStream
import java.net.HttpURLConnection
import java.net.URL
import java.net.URLEncoder
import java.security.MessageDigest

object AlbumArtFetcher {

    suspend fun fetchOrLoadCached(
        context: Context,
        artist: String,
        title: String
    ): Bitmap? = withContext(Dispatchers.IO) {
        val cleanQuery = "\$artist \$title".trim()
        if (cleanQuery.length < 3) return@withContext null

        val cacheDir = File(context.cacheDir, "bt_album_art").apply { mkdirs() }
        val key = sha1(cleanQuery.lowercase())
        val cacheFile = File(cacheDir, "\$key.jpg")

        if (cacheFile.exists() && cacheFile.length() > 100) {
            return@withContext BitmapFactory.decodeFile(cacheFile.absolutePath)
        }

        try {
            val encoded = URLEncoder.encode(cleanQuery, "UTF-8")
            val apiUrl = "https://itunes.apple.com/search?term=\$encoded&media=music&entity=song&limit=1"
            val conn = (URL(apiUrl).openConnection() as HttpURLConnection).apply {
                connectTimeout = 4000
                readTimeout = 4000
            }
            if (conn.responseCode != 200) return@withContext null
            val body = conn.inputStream.bufferedReader().use { it.readText() }
            val results = JSONObject(body).optJSONArray("results") ?: return@withContext null
            if (results.length() == 0) return@withContext null

            val artworkUrl = results.getJSONObject(0)
                .optString("artworkUrl100", "")
                .replace("100x100bb", "400x400bb")
            if (artworkUrl.isBlank()) return@withContext null

            val imgStream = URL(artworkUrl).openStream()
            val bitmap = BitmapFactory.decodeStream(imgStream) ?: return@withContext null
            FileOutputStream(cacheFile).use { out ->
                bitmap.compress(Bitmap.CompressFormat.JPEG, 88, out)
            }
            bitmap
        } catch (_: Exception) {
            null
        }
    }

    private fun sha1(input: String): String {
        val digest = MessageDigest.getInstance("SHA-1").digest(input.toByteArray())
        return digest.joinToString("") { "%02x".format(it) }
    }
}
`;

  const mediaMonitorServiceKt = `package ${cfg.packageId}

import android.content.ComponentName
import android.content.Context
import android.graphics.Bitmap
import android.media.AudioManager
import android.media.MediaMetadata
import android.media.session.MediaController
import android.media.session.MediaSessionManager
import android.media.session.PlaybackState
import android.service.notification.NotificationListenerService
import android.view.KeyEvent

data class LiveMediaState(
    val title: String = "No Media Playing",
    val artist: String = "Bluetooth Audio Ready",
    val sourcePackage: String = "",
    val isRadio: Boolean = false,
    val isPlaying: Boolean = false,
    val embeddedArtwork: Bitmap? = null
)

class MediaMonitorService : NotificationListenerService() {

    companion object {
        private const val CONFIGURED_RADIO_PKG = "${cfg.radioPackage}"

        @Volatile
        var currentState: LiveMediaState = LiveMediaState()
        private var listener: ((LiveMediaState) -> Unit)? = null
        private var activeController: MediaController? = null

        fun isRadioPackage(pkg: String): Boolean {
            return pkg == CONFIGURED_RADIO_PKG ||
                pkg == "com.navimods.radio" ||
                pkg == "com.navimods.radio.basic" ||
                pkg == "com.hcn.autoradio" ||
                pkg.contains("radio", ignoreCase = true)
        }

        fun setStateListener(cb: ((LiveMediaState) -> Unit)?) {
            listener = cb
            cb?.invoke(currentState)
        }

        fun sendMediaAction(context: Context, keyCode: Int) {
            val controller = activeController
            if (controller != null) {
                when (keyCode) {
                    KeyEvent.KEYCODE_MEDIA_PLAY_PAUSE -> {
                        if (currentState.isPlaying) controller.transportControls.pause()
                        else controller.transportControls.play()
                    }
                    KeyEvent.KEYCODE_MEDIA_NEXT -> controller.transportControls.skipToNext()
                    KeyEvent.KEYCODE_MEDIA_PREVIOUS -> controller.transportControls.skipToPrevious()
                }
                return
            }
            val audioManager = context.getSystemService(Context.AUDIO_SERVICE) as AudioManager
            audioManager.dispatchMediaKeyEvent(KeyEvent(KeyEvent.ACTION_DOWN, keyCode))
            audioManager.dispatchMediaKeyEvent(KeyEvent(KeyEvent.ACTION_UP, keyCode))
        }
    }

    private var sessionManager: MediaSessionManager? = null
    private val trackedCallbacks = mutableMapOf<MediaController, MediaController.Callback>()

    private val sessionsChangedListener =
        MediaSessionManager.OnActiveSessionsChangedListener { controllers ->
            attachAllControllers(controllers)
        }

    override fun onListenerConnected() {
        super.onListenerConnected()
        sessionManager = getSystemService(Context.MEDIA_SESSION_SERVICE) as MediaSessionManager
        val component = ComponentName(this, MediaMonitorService::class.java)
        try {
            val controllers = sessionManager?.getActiveSessions(component)
            attachAllControllers(controllers)
            sessionManager?.addOnActiveSessionsChangedListener(sessionsChangedListener, component)
        } catch (_: SecurityException) {
        }
    }

    override fun onDestroy() {
        super.onDestroy()
        clearTrackedCallbacks()
        sessionManager?.removeOnActiveSessionsChangedListener(sessionsChangedListener)
    }

    private fun clearTrackedCallbacks() {
        trackedCallbacks.forEach { (controller, cb) ->
            try {
                controller.unregisterCallback(cb)
            } catch (_: Exception) {
            }
        }
        trackedCallbacks.clear()
    }

    private fun attachAllControllers(controllers: List<MediaController>?) {
        clearTrackedCallbacks()
        if (controllers.isNullOrEmpty()) return

        // Listen to every active session (NavRadio+ AND Bluetooth Music) so whichever starts
        // playing immediately takes over the shared right media card.
        controllers.forEach { controller ->
            val cb = object : MediaController.Callback() {
                override fun onMetadataChanged(metadata: MediaMetadata?) {
                    if (controller == activeController ||
                        controller.playbackState?.state == PlaybackState.STATE_PLAYING
                    ) {
                        activeController = controller
                        publishFromController(controller)
                    }
                }

                override fun onPlaybackStateChanged(state: PlaybackState?) {
                    if (state?.state == PlaybackState.STATE_PLAYING) {
                        activeController = controller
                        publishFromController(controller)
                    } else if (controller == activeController) {
                        val otherPlaying = trackedCallbacks.keys.firstOrNull {
                            it != controller && it.playbackState?.state == PlaybackState.STATE_PLAYING
                        }
                        if (otherPlaying != null) {
                            activeController = otherPlaying
                            publishFromController(otherPlaying)
                        } else {
                            publishFromController(controller)
                        }
                    }
                }
            }
            controller.registerCallback(cb)
            trackedCallbacks[controller] = cb
        }

        activeController = controllers.firstOrNull {
            it.playbackState?.state == PlaybackState.STATE_PLAYING
        } ?: controllers.firstOrNull()

        publishFromController(activeController)
    }

    private fun publishFromController(controller: MediaController?) {
        if (controller == null) return
        val pkg = controller.packageName ?: ""
        val radio = isRadioPackage(pkg)
        val meta = controller.metadata
        val title = meta?.getString(MediaMetadata.METADATA_KEY_TITLE)
            ?: meta?.getString(MediaMetadata.METADATA_KEY_DISPLAY_TITLE)
            ?: if (radio) "FM Radio" else "Bluetooth Audio"
        val artist = meta?.getString(MediaMetadata.METADATA_KEY_ARTIST)
            ?: meta?.getString(MediaMetadata.METADATA_KEY_ALBUM_ARTIST)
            ?: meta?.getString(MediaMetadata.METADATA_KEY_DISPLAY_SUBTITLE)
            ?: if (radio) "NavRadio+" else "Bluetooth Music"
        val art = meta?.getBitmap(MediaMetadata.METADATA_KEY_ALBUM_ART)
            ?: meta?.getBitmap(MediaMetadata.METADATA_KEY_ART)
        val playing = controller.playbackState?.state == PlaybackState.STATE_PLAYING

        currentState = LiveMediaState(
            title = title,
            artist = artist,
            sourcePackage = pkg,
            isRadio = radio,
            isPlaying = playing,
            embeddedArtwork = art
        )
        listener?.invoke(currentState)
    }
}
`;

  const mainActivityKt = `package ${cfg.packageId}

import android.Manifest
import android.annotation.SuppressLint
import android.app.ActivityOptions
import android.app.AlertDialog
import android.appwidget.AppWidgetHost
import android.appwidget.AppWidgetManager
import android.content.BroadcastReceiver
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.content.pm.PackageManager
import android.content.pm.ResolveInfo
import android.graphics.Color
import android.graphics.Rect
import android.location.Location
import android.location.LocationListener
import android.location.LocationManager
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.provider.Settings
import android.view.KeyEvent
import android.view.View
import android.view.ViewGroup
import android.widget.Button
import android.widget.EditText
import android.widget.FrameLayout
import android.widget.ImageButton
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity
import androidx.core.app.ActivityCompat
import androidx.core.content.ContextCompat
import androidx.recyclerview.widget.GridLayoutManager
import androidx.recyclerview.widget.RecyclerView
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.launch
import org.osmdroid.config.Configuration
import org.osmdroid.tileprovider.tilesource.TileSourceFactory
import org.osmdroid.util.GeoPoint
import org.osmdroid.views.MapView
import org.osmdroid.views.overlay.Marker
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

data class DockSlotDefault(
    val index: Int,
    val packageName: String,
    val fallbackIconRes: Int,
    val isCoMaps: Boolean = false,
    val isDrawer: Boolean = false
)

/**
 * Custom 1280x720 Landscape Car Launcher matching your Stock ZA001 3-Column Glass Layout:
 * - Left Hero Card: Live GPS Speedometer + OpenStreetMap / 1-Tap Freeform CoMaps PiP
 * - Middle Column: Large Clock & Date Card + BT Connected / NavRadio+ Widget Card
 * - Right Hero Card: Bluetooth Media Player with Automatic Album Art Lookup & Circular Controls
 * - Quick Shortcut Row: Customizable App Icons + "+" Slot
 * - Bottom Dock: 7 Customizable Icon-Only Buttons (Long-Press any icon to reassign!)
 */
class MainActivity : AppCompatActivity(), LocationListener {

    companion object {
        private const val APPWIDGET_HOST_ID = 8581
        private const val REQ_PICK_APPWIDGET = 1001
        private const val REQ_CREATE_APPWIDGET = 1002
        private const val REQ_LOCATION_PERM = 1003
        private const val PREFS_NAME = "za001_launcher_prefs"
        private const val KEY_BOUND_WIDGET_ID = "bound_widget_id"
        private const val KEY_DOCK_PREFIX = "dock_slot_pkg_"
        private const val KEY_SHORTCUT_PREFIX = "quick_shortcut_pkg_"
        private const val KEY_USE_MPH = "launcher_use_mph"
        private const val KEY_SHOW_MAP = "launcher_show_map"
        private const val KEY_GITHUB_REPO = "launcher_github_repo"
        private const val DRAWER_SENTINEL = "__APP_DRAWER__"
        private const val LAUNCHER_SETTINGS_SENTINEL = "__LAUNCHER_SETTINGS__"
        private const val BT_MUSIC_SENTINEL = "__BT_MUSIC__"
        private const val COMAPS_PRIMARY_PKG = "${cfg.comapsPackage}"
        private const val USE_MPH = ${cfg.speedUnit === 'MPH' ? 'true' : 'false'}
        private const val DEFAULT_SHOW_MAP = ${cfg.leftCardMode === 'comaps-map' ? 'true' : 'false'}
        private const val FETCH_ALBUM_ART = ${cfg.enableAlbumArtLookup ? 'true' : 'false'}
    }

    private val defaultDockSlots = listOf(
${kotlinDockDefaults}
    )

    private val defaultQuickShortcuts = listOf(
        BT_MUSIC_SENTINEL,
        "com.zjinnova.zlink",
        "${cfg.radioPackage}",
        LAUNCHER_SETTINGS_SENTINEL
    )

    private lateinit var appWidgetManager: AppWidgetManager
    private lateinit var appWidgetHost: AppWidgetHost
    private lateinit var widgetContainer: FrameLayout
    private lateinit var mapView: MapView
    private lateinit var txtSpeed: TextView
    private lateinit var txtSpeedUnit: TextView
    private lateinit var txtClock: TextView
    private lateinit var txtClockAmPm: TextView
    private lateinit var txtDate: TextView
    private lateinit var txtWeekday: TextView
    private lateinit var txtMediaSourceBadge: TextView
    private lateinit var imgMediaSourceIcon: ImageView
    private lateinit var txtTrackTitle: TextView
    private lateinit var txtTrackArtist: TextView
    private lateinit var btnMediaPlayPause: ImageButton
    private lateinit var appDrawerOverlay: LinearLayout
    private lateinit var appDrawerRecycler: RecyclerView
    private lateinit var dockButtons: List<ImageButton>
    private lateinit var quickShortcutIcons: List<ImageView>
    private lateinit var quickShortcutLabels: List<TextView>

    private var carMarker: Marker? = null
    private var lastLocation: Location? = null
    private var locationManager: LocationManager? = null
    private val uiScope = CoroutineScope(Dispatchers.Main + Job())
    private var lastArtKey = ""
    private var useMph = USE_MPH
    private var showMapCard = DEFAULT_SHOW_MAP

    private val clockReceiver = object : BroadcastReceiver() {
        override fun onReceive(context: Context?, intent: Intent?) {
            updateClockAndDate()
        }
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        Configuration.getInstance().userAgentValue = packageName
        setContentView(R.layout.activity_main)

        appWidgetManager = AppWidgetManager.getInstance(this)
        appWidgetHost = AppWidgetHost(this, APPWIDGET_HOST_ID)

        widgetContainer = findViewById(R.id.widgetHostContainer)
        mapView = findViewById(R.id.osmMapView)
        txtSpeed = findViewById(R.id.txtGpsSpeed)
        txtSpeedUnit = findViewById(R.id.txtGpsUnit)
        txtClock = findViewById(R.id.txtClockTime)
        txtClockAmPm = findViewById(R.id.txtClockAmPm)
        txtDate = findViewById(R.id.txtClockDate)
        txtWeekday = findViewById(R.id.txtClockWeekday)
        txtMediaSourceBadge = findViewById(R.id.txtMediaSourceBadge)
        imgMediaSourceIcon = findViewById(R.id.imgMediaSourceIcon)
        txtTrackTitle = findViewById(R.id.txtTrackTitle)
        txtTrackArtist = findViewById(R.id.txtTrackArtist)
        btnMediaPlayPause = findViewById(R.id.btnMediaPlayPause)
        appDrawerOverlay = findViewById(R.id.appDrawerOverlay)
        appDrawerRecycler = findViewById(R.id.appDrawerRecycler)

        dockButtons = listOf(
            findViewById(R.id.dockSlot0),
            findViewById(R.id.dockSlot1),
            findViewById(R.id.dockSlot2),
            findViewById(R.id.dockSlot3),
            findViewById(R.id.dockSlot4),
            findViewById(R.id.dockSlot5),
            findViewById(R.id.dockSlot6)
        )

        quickShortcutIcons = listOf(
            findViewById(R.id.quickIcon0),
            findViewById(R.id.quickIcon1),
            findViewById(R.id.quickIcon2),
            findViewById(R.id.quickIcon3)
        )
        quickShortcutLabels = listOf(
            findViewById(R.id.quickLabel0),
            findViewById(R.id.quickLabel1),
            findViewById(R.id.quickLabel2),
            findViewById(R.id.quickLabel3)
        )

        val prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        useMph = prefs.getBoolean(KEY_USE_MPH, USE_MPH)
        showMapCard = prefs.getBoolean(KEY_SHOW_MAP, DEFAULT_SHOW_MAP)
        txtSpeedUnit.text = if (useMph) "mph" else "km/h"
        mapView.visibility = if (showMapCard) View.VISIBLE else View.GONE
        updateClockAndDate()
        setupLeftCard()
        setupWidgetHost()
        setupMediaControls()
        setupQuickShortcuts()
        setupCustomizableDock()
        setupAppDrawer()
        requestGpsIfNeeded()
    }

    override fun onStart() {
        super.onStart()
        appWidgetHost.startListening()
        registerReceiver(clockReceiver, IntentFilter(Intent.ACTION_TIME_TICK))
        updateClockAndDate()
    }

    override fun onStop() {
        super.onStop()
        appWidgetHost.stopListening()
        try { unregisterReceiver(clockReceiver) } catch (_: Exception) {}
    }

    override fun onResume() {
        super.onResume()
        mapView.onResume()
    }

    override fun onPause() {
        super.onPause()
        mapView.onPause()
    }

    private fun updateClockAndDate() {
        val now = Date()
        txtClock.text = SimpleDateFormat("hh:mm", Locale.getDefault()).format(now)
        txtClockAmPm.text = SimpleDateFormat("a", Locale.getDefault()).format(now).uppercase()
        txtDate.text = SimpleDateFormat("d MMMM yyyy", Locale.getDefault()).format(now)
        txtWeekday.text = SimpleDateFormat("EEEE", Locale.getDefault()).format(now)
    }

    private fun setupLeftCard() {
        mapView.setTileSource(TileSourceFactory.MAPNIK)
        mapView.setMultiTouchControls(true)
        mapView.controller.setZoom(15.5)
        mapView.controller.setCenter(GeoPoint(37.7749, -122.4194))

        // Tap left card to launch CoMaps inside the left-card PiP bounds (long-press for full screen)
        val leftCard = findViewById<FrameLayout>(R.id.leftHeroCard)
        leftCard.setOnClickListener {
            launchCoMaps(freeformCardBounds = true)
        }
        leftCard.setOnLongClickListener {
            launchCoMaps(freeformCardBounds = false)
            true
        }
    }

    private fun setupQuickShortcuts() {
        val prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val containers = listOf<View>(
            findViewById(R.id.quickSlot0),
            findViewById(R.id.quickSlot1),
            findViewById(R.id.quickSlot2),
            findViewById(R.id.quickSlot3)
        )
        containers.forEachIndexed { idx, container ->
            val pkg = prefs.getString("\$KEY_SHORTCUT_PREFIX\$idx", defaultQuickShortcuts[idx])
                ?: defaultQuickShortcuts[idx]
            bindQuickShortcutVisual(idx, pkg)
            container.setOnClickListener {
                val current = prefs.getString("\$KEY_SHORTCUT_PREFIX\$idx", defaultQuickShortcuts[idx])
                    ?: defaultQuickShortcuts[idx]
                when (current) {
                    LAUNCHER_SETTINGS_SENTINEL -> showLauncherSettingsDialog()
                    BT_MUSIC_SENTINEL -> launchBtMusicPlayer()
                    else -> launchPackage(current)
                }
            }
            container.setOnLongClickListener {
                showAppPickerForKey("\$KEY_SHORTCUT_PREFIX\$idx", "Shortcut #\${idx + 1}") { chosen ->
                    bindQuickShortcutVisual(idx, chosen)
                }
                true
            }
        }

        // "+" button lets user customize the 3rd shortcut slot or open App Drawer
        findViewById<View>(R.id.quickSlotAdd).setOnClickListener {
            showAppPickerForKey("\${KEY_SHORTCUT_PREFIX}2", "Add Quick App Shortcut") { chosen ->
                bindQuickShortcutVisual(2, chosen)
            }
        }
    }

    private fun getInstalledVersionName(): String {
        return try {
            packageManager.getPackageInfo(packageName, 0).versionName ?: "1.0.0"
        } catch (_: Exception) {
            "1.0.0"
        }
    }

    private fun getConfiguredGithubRepo(): String {
        val prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val saved = prefs.getString(KEY_GITHUB_REPO, "")?.trim().orEmpty()
        if (saved.isNotEmpty()) return saved
        return getString(R.string.github_repo).trim()
    }

    private fun showLauncherSettingsDialog() {
        val prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val currentVer = getInstalledVersionName()
        val currentRepo = getConfiguredGithubRepo()
        val items = arrayOf(
            "Check GitHub for Update (Current: v\$currentVer)",
            "GitHub Update Repo: \${if (currentRepo.isNotBlank()) currentRepo else "Tap to set owner/repo"}",
            "Speed Unit: \${if (useMph) "mph (tap to switch to km/h)" else "km/h (tap to switch to mph)"}",
            "Left Card: \${if (showMapCard) "CoMaps Live Map (tap for 2008 Fusion)" else "2008 Fusion (tap for CoMaps Map)"}",
            "Media & NavRadio+ Access (Notification Listener)",
            "Set as Default Home Launcher",
            "Reset Dock & Quick Shortcuts to Defaults",
            "Open Head Unit / Android Settings"
        )
        AlertDialog.Builder(this)
            .setTitle("Launcher Settings")
            .setItems(items) { _, which ->
                when (which) {
                    0 -> checkForGithubUpdate()
                    1 -> promptForGithubRepo(runCheckAfter = false)
                    2 -> {
                        useMph = !useMph
                        prefs.edit().putBoolean(KEY_USE_MPH, useMph).apply()
                        txtSpeedUnit.text = if (useMph) "mph" else "km/h"
                        lastLocation?.let { onLocationChanged(it) }
                    }
                    3 -> {
                        showMapCard = !showMapCard
                        prefs.edit().putBoolean(KEY_SHOW_MAP, showMapCard).apply()
                        mapView.visibility = if (showMapCard) View.VISIBLE else View.GONE
                    }
                    4 -> {
                        try {
                            startActivity(Intent(Settings.ACTION_NOTIFICATION_LISTENER_SETTINGS))
                        } catch (_: Exception) {
                        }
                    }
                    5 -> {
                        try {
                            startActivity(Intent(Settings.ACTION_HOME_SETTINGS))
                        } catch (_: Exception) {
                        }
                    }
                    6 -> {
                        val editor = prefs.edit()
                        for (i in 0..6) editor.remove("\$KEY_DOCK_PREFIX\$i")
                        for (i in 0..3) editor.remove("\$KEY_SHORTCUT_PREFIX\$i")
                        editor.apply()
                        setupQuickShortcuts()
                        setupCustomizableDock()
                    }
                    7 -> {
                        val carSettings = packageManager.getLaunchIntentForPackage("com.hcn.autosetting")
                        if (carSettings != null) {
                            startActivity(carSettings)
                        } else {
                            startActivity(Intent(Settings.ACTION_SETTINGS))
                        }
                    }
                }
            }
            .setNegativeButton("Close", null)
            .show()
    }

    private fun promptForGithubRepo(runCheckAfter: Boolean) {
        val prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val input = EditText(this).apply {
            hint = "username/repository"
            setText(getConfiguredGithubRepo())
            setSingleLine(true)
        }
        AlertDialog.Builder(this)
            .setTitle("GitHub Repository")
            .setMessage("Enter your GitHub repository (owner/repo) that publishes launcher APK releases:")
            .setView(input)
            .setPositiveButton("Save") { _, _ ->
                val cleaned = LauncherUpdater.normalizeRepo(input.text.toString())
                prefs.edit().putString(KEY_GITHUB_REPO, cleaned).apply()
                if (runCheckAfter && cleaned.isNotBlank()) {
                    checkForGithubUpdate()
                }
            }
            .setNegativeButton("Cancel", null)
            .show()
    }

    private fun checkForGithubUpdate() {
        val repo = getConfiguredGithubRepo()
        if (repo.isBlank()) {
            promptForGithubRepo(runCheckAfter = true)
            return
        }
        val currentVer = getInstalledVersionName()
        val checkingDialog = AlertDialog.Builder(this)
            .setTitle("Checking GitHub...")
            .setMessage("Checking \$repo for a newer launcher APK...")
            .setCancelable(false)
            .show()

        uiScope.launch {
            val result = LauncherUpdater.fetchLatestRelease(repo)
            checkingDialog.dismiss()
            result.onSuccess { release ->
                val hasUpdate = LauncherUpdater.isNewerVersion(release.versionName, currentVer)
                if (hasUpdate) {
                    AlertDialog.Builder(this@MainActivity)
                        .setTitle("Update Available: \${release.tagName}")
                        .setMessage("Installed: v\$currentVer\\nLatest: \${release.tagName}\\n\\n\${release.apkName}")
                        .setPositiveButton("Download & Install") { _, _ ->
                            downloadAndInstallUpdate(release)
                        }
                        .setNegativeButton("Later", null)
                        .show()
                } else {
                    AlertDialog.Builder(this@MainActivity)
                        .setTitle("Launcher Is Up to Date")
                        .setMessage("Installed: v\$currentVer\\nLatest on GitHub: \${release.tagName}")
                        .setPositiveButton("OK", null)
                        .setNeutralButton("Reinstall \${release.tagName}") { _, _ ->
                            downloadAndInstallUpdate(release)
                        }
                        .show()
                }
            }.onFailure { err ->
                AlertDialog.Builder(this@MainActivity)
                    .setTitle("Update Check Failed")
                    .setMessage(err.message ?: "Could not reach GitHub.")
                    .setPositiveButton("OK", null)
                    .setNeutralButton("Change Repo") { _, _ ->
                        promptForGithubRepo(runCheckAfter = true)
                    }
                    .show()
            }
        }
    }

    private fun downloadAndInstallUpdate(release: ReleaseInfo) {
        val progressDialog = AlertDialog.Builder(this)
            .setTitle("Downloading \${release.tagName}")
            .setMessage("Downloading \${release.apkName} (0%)...")
            .setCancelable(false)
            .show()

        uiScope.launch {
            val result = LauncherUpdater.downloadApk(applicationContext, release.apkUrl) { pct ->
                runOnUiThread {
                    progressDialog.setMessage("Downloading \${release.apkName} (\$pct%)...")
                }
            }
            progressDialog.dismiss()
            result.onSuccess { apkFile ->
                val started = LauncherUpdater.installApk(this@MainActivity, apkFile)
                if (!started) {
                    AlertDialog.Builder(this@MainActivity)
                        .setTitle("Allow App Installs")
                        .setMessage("Enable 'Allow from this source' for ZA001 Car Launcher, then press Back and tap Install Now.")
                        .setPositiveButton("Install Now") { _, _ ->
                            LauncherUpdater.installApk(this@MainActivity, apkFile)
                        }
                        .setNegativeButton("Close", null)
                        .show()
                }
            }.onFailure { err ->
                AlertDialog.Builder(this@MainActivity)
                    .setTitle("Download Failed")
                    .setMessage(err.message ?: "Failed to download APK.")
                    .setPositiveButton("OK", null)
                    .show()
            }
        }
    }

    private fun bindQuickShortcutVisual(idx: Int, pkg: String) {
        val iconView = quickShortcutIcons[idx]
        val labelView = quickShortcutLabels[idx]
        if (pkg == LAUNCHER_SETTINGS_SENTINEL) {
            iconView.setImageResource(R.drawable.ic_dock_settings)
            labelView.text = "Settings"
            return
        }
        if (pkg == BT_MUSIC_SENTINEL) {
            val btMusic = findBtMusicActivity()
            if (btMusic != null) {
                iconView.setImageDrawable(btMusic.loadIcon(packageManager))
                labelView.text = btMusic.loadLabel(packageManager)
            } else {
                iconView.setImageResource(R.drawable.ic_dock_music)
                labelView.text = "BT Music"
            }
            return
        }
        if (pkg.contains('/')) {
            val parts = pkg.split('/', limit = 2)
            try {
                val actInfo = packageManager.getActivityInfo(ComponentName(parts[0], parts[1]), 0)
                iconView.setImageDrawable(actInfo.loadIcon(packageManager))
                labelView.text = actInfo.loadLabel(packageManager)
                return
            } catch (_: Exception) {
            }
        }
        try {
            val info = packageManager.getApplicationInfo(pkg, 0)
            iconView.setImageDrawable(packageManager.getApplicationIcon(info))
            labelView.text = packageManager.getApplicationLabel(info)
        } catch (_: Exception) {
            iconView.setImageResource(R.drawable.ic_dock_apps)
            labelView.text = pkg.substringAfterLast('.').replaceFirstChar { it.uppercase() }
        }
    }

    private fun setupCustomizableDock() {
        val prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        dockButtons.forEachIndexed { idx, btn ->
            val fallback = defaultDockSlots[idx]
            val assignedPkg = prefs.getString("\$KEY_DOCK_PREFIX\$idx", fallback.packageName)
                ?: fallback.packageName

            bindDockButtonVisual(btn, assignedPkg, fallback)

            btn.setOnClickListener {
                val currentPkg = prefs.getString("\$KEY_DOCK_PREFIX\$idx", fallback.packageName)
                    ?: fallback.packageName
                when {
                    currentPkg == DRAWER_SENTINEL -> {
                        appDrawerOverlay.visibility =
                            if (appDrawerOverlay.visibility == View.VISIBLE) View.GONE else View.VISIBLE
                    }
                    currentPkg == LAUNCHER_SETTINGS_SENTINEL -> showLauncherSettingsDialog()
                    currentPkg == BT_MUSIC_SENTINEL -> launchBtMusicPlayer()
                    currentPkg == "app.comaps.google" || currentPkg == "app.comaps.fdroid" ||
                        currentPkg.startsWith("app.comaps.google/") || currentPkg.startsWith("app.comaps.fdroid/") -> {
                        launchCoMaps(freeformCardBounds = false)
                    }
                    else -> launchPackage(currentPkg)
                }
            }

            // Long-press any of the 7 dock icons to swap it to any installed app
            btn.setOnLongClickListener {
                showAppPickerForKey("\$KEY_DOCK_PREFIX\$idx", "Customize Dock Icon #\${idx + 1}", includeDrawer = true) { chosen ->
                    bindDockButtonVisual(btn, chosen, fallback)
                }
                true
            }
        }
    }

    private fun bindDockButtonVisual(
        btn: ImageButton,
        pkg: String,
        fallback: DockSlotDefault
    ) {
        if (pkg == DRAWER_SENTINEL) {
            btn.setImageResource(R.drawable.ic_dock_apps)
            return
        }
        // Keep crisp stock white line icon when using default slot package; show real app icon if user swaps to another app
        if (pkg == fallback.packageName) {
            btn.setImageResource(fallback.fallbackIconRes)
            return
        }
        if (pkg.contains('/')) {
            val parts = pkg.split('/', limit = 2)
            try {
                val actInfo = packageManager.getActivityInfo(ComponentName(parts[0], parts[1]), 0)
                btn.setImageDrawable(actInfo.loadIcon(packageManager))
                btn.imageTintList = null
                return
            } catch (_: Exception) {
            }
        }
        try {
            btn.setImageDrawable(packageManager.getApplicationIcon(pkg))
            btn.imageTintList = null
        } catch (_: Exception) {
            btn.setImageResource(fallback.fallbackIconRes)
        }
    }

    private fun showAppPickerForKey(
        prefKey: String,
        title: String,
        includeDrawer: Boolean = false,
        onSelected: (String) -> Unit
    ) {
        val mainIntent = Intent(Intent.ACTION_MAIN, null).addCategory(Intent.CATEGORY_LAUNCHER)
        val installed = packageManager.queryIntentActivities(mainIntent, 0)
            .sortedBy { it.loadLabel(packageManager).toString().lowercase() }

        val labels = mutableListOf<String>()
        val targets = mutableListOf<String>()
        if (includeDrawer) {
            labels.add("All Apps Drawer (Built-In)")
            targets.add(DRAWER_SENTINEL)
        }
        for (app in installed) {
            labels.add(app.loadLabel(packageManager).toString())
            // Store exact package/activity so multi-activity apps like BT Music vs Bluetooth open the exact screen
            targets.add("\${app.activityInfo.packageName}/\${app.activityInfo.name}")
        }

        AlertDialog.Builder(this)
            .setTitle(title)
            .setItems(labels.toTypedArray()) { _, which ->
                val chosenTarget = targets[which]
                getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
                    .edit()
                    .putString(prefKey, chosenTarget)
                    .apply()
                onSelected(chosenTarget)
            }
            .setNegativeButton("Cancel", null)
            .show()
    }

    private fun findBtMusicActivity(): ResolveInfo? {
        val mainIntent = Intent(Intent.ACTION_MAIN, null).addCategory(Intent.CATEGORY_LAUNCHER)
        val activities = packageManager.queryIntentActivities(mainIntent, 0)

        // 1. Match launcher icon label (e.g. "BT Music", "Bluetooth Music", "A2DP")
        activities.firstOrNull { info ->
            val label = info.loadLabel(packageManager).toString().lowercase()
            label.contains("bt music") ||
                label.contains("btmusic") ||
                label.contains("bluetooth music") ||
                label.contains("bt audio") ||
                label == "a2dp" ||
                label.contains("a2dp")
        }?.let { return it }

        // 2. Match a dedicated music/a2dp activity inside any Bluetooth head-unit package
        activities.firstOrNull { info ->
            val pkg = info.activityInfo.packageName.lowercase()
            val cls = info.activityInfo.name.lowercase()
            (pkg.contains("bluetooth") || pkg.contains(".bt")) &&
                (cls.contains("music") || cls.contains("a2dp") || cls.contains("avrcp") || cls.contains("player"))
        }?.let { return it }

        // 3. Match known standalone BT Music packages on UIS8581A / HCN / FYT head units
        val btMusicPkgs = setOf(
            "com.hcn.btmusic",
            "com.syu.btmusic",
            "com.tw.btmusic",
            "com.qf.btmusic",
            "com.ts.btmusic"
        )
        return activities.firstOrNull { it.activityInfo.packageName in btMusicPkgs }
    }

    private fun launchBtMusicPlayer() {
        val btMusic = findBtMusicActivity()
        if (btMusic != null) {
            launchComponent(btMusic.activityInfo.packageName, btMusic.activityInfo.name)
            return
        }
        // Fallback: try starting A2DP playback via media key if no dedicated BT Music activity exists
        MediaMonitorService.sendMediaAction(this, KeyEvent.KEYCODE_MEDIA_PLAY_PAUSE)
    }

    private fun launchComponent(pkg: String, cls: String) {
        val intent = Intent(Intent.ACTION_MAIN).apply {
            addCategory(Intent.CATEGORY_LAUNCHER)
            component = ComponentName(pkg, cls)
            addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_RESET_TASK_IF_NEEDED)
        }
        try {
            startActivity(intent)
        } catch (_: Exception) {
            launchPackage(pkg)
        }
    }

    private fun launchPackage(target: String) {
        if (target == BT_MUSIC_SENTINEL) {
            launchBtMusicPlayer()
            return
        }
        if (target == LAUNCHER_SETTINGS_SENTINEL) {
            showLauncherSettingsDialog()
            return
        }
        if (target.contains('/')) {
            val parts = target.split('/', limit = 2)
            launchComponent(parts[0], parts[1])
            return
        }
        val intent = packageManager.getLaunchIntentForPackage(target) ?: return
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        try {
            startActivity(intent)
        } catch (_: Exception) {
        }
    }

    private fun launchCoMaps(freeformCardBounds: Boolean) {
        val pkg = listOf(COMAPS_PRIMARY_PKG, "app.comaps.google", "app.comaps.fdroid")
            .firstOrNull { packageManager.getLaunchIntentForPackage(it) != null }

        val intent = if (pkg != null) {
            packageManager.getLaunchIntentForPackage(pkg)!!
        } else {
            val loc = lastLocation
            val uri = if (loc != null) "geo:\${loc.latitude},\${loc.longitude}?z=16" else "geo:0,0"
            Intent(Intent.ACTION_VIEW, Uri.parse(uri))
        }

        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_LAUNCH_ADJACENT)

        if (freeformCardBounds && Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) {
            try {
                val bounds = Rect(${freeformLeftPx}, ${freeformTopPx}, ${freeformRightPx}, ${freeformBottomPx})
                val opts = ActivityOptions.makeBasic().setLaunchBounds(bounds)
                startActivity(intent, opts.toBundle())
                return
            } catch (_: Exception) {
            }
        }
        try {
            startActivity(intent)
        } catch (_: Exception) {
        }
    }

    private fun setupWidgetHost() {
        val prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val savedId = prefs.getInt(KEY_BOUND_WIDGET_ID, -1)
        if (savedId != -1 && appWidgetManager.getAppWidgetInfo(savedId) != null) {
            mountWidget(savedId)
        }
        // Long-press the middle BT / Widget card to bind NavRadio+ or any Android widget
        findViewById<View>(R.id.middleStatusCard).setOnLongClickListener {
            val appWidgetId = appWidgetHost.allocateAppWidgetId()
            val pickIntent = Intent(AppWidgetManager.ACTION_APPWIDGET_PICK).apply {
                putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, appWidgetId)
            }
            startActivityForResult(pickIntent, REQ_PICK_APPWIDGET)
            true
        }
        findViewById<View>(R.id.middleStatusCard).setOnClickListener {
            launchBluetoothConnectionApp()
        }
    }

    private fun launchBluetoothConnectionApp() {
        val btPackages = listOf(
            "com.hcn.bluetooth",
            "com.syu.bt",
            "com.tw.bt",
            "com.goodocom.gocsdk"
        )
        for (pkg in btPackages) {
            val intent = packageManager.getLaunchIntentForPackage(pkg)
            if (intent != null) {
                intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                try {
                    startActivity(intent)
                    return
                } catch (_: Exception) {
                }
            }
        }
        try {
            startActivity(Intent(Settings.ACTION_BLUETOOTH_SETTINGS).apply {
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            })
        } catch (_: Exception) {
        }
    }

    private fun mountWidget(appWidgetId: Int) {
        val info = appWidgetManager.getAppWidgetInfo(appWidgetId) ?: return
        val hostView = appWidgetHost.createView(applicationContext, appWidgetId, info)
        hostView.setAppWidget(appWidgetId, info)
        widgetContainer.removeAllViews()
        widgetContainer.addView(
            hostView,
            FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            )
        )
        getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
            .edit()
            .putInt(KEY_BOUND_WIDGET_ID, appWidgetId)
            .apply()
    }

    @Deprecated("Handled for Android 10 compatibility")
    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        super.onActivityResult(requestCode, resultCode, data)
        val widgetId = data?.getIntExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, -1) ?: -1
        if (resultCode == RESULT_OK && widgetId != -1) {
            if (requestCode == REQ_PICK_APPWIDGET) {
                val info = appWidgetManager.getAppWidgetInfo(widgetId)
                if (info?.configure != null) {
                    val intent = Intent(AppWidgetManager.ACTION_APPWIDGET_CONFIGURE).apply {
                        component = info.configure
                        putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, widgetId)
                    }
                    startActivityForResult(intent, REQ_CREATE_APPWIDGET)
                } else {
                    mountWidget(widgetId)
                }
            } else if (requestCode == REQ_CREATE_APPWIDGET) {
                mountWidget(widgetId)
            }
        } else if (widgetId != -1) {
            appWidgetHost.deleteAppWidgetId(widgetId)
        }
    }

    private fun setupMediaControls() {
        findViewById<ImageButton>(R.id.btnMediaPrev).setOnClickListener {
            MediaMonitorService.sendMediaAction(this, KeyEvent.KEYCODE_MEDIA_PREVIOUS)
        }
        btnMediaPlayPause.setOnClickListener {
            MediaMonitorService.sendMediaAction(this, KeyEvent.KEYCODE_MEDIA_PLAY_PAUSE)
        }
        findViewById<ImageButton>(R.id.btnMediaNext).setOnClickListener {
            MediaMonitorService.sendMediaAction(this, KeyEvent.KEYCODE_MEDIA_NEXT)
        }
        // Tap the top-left source indicator to manually flip between NavRadio+ and Bluetooth Music
        findViewById<View>(R.id.btnMediaSourceSwitch).setOnClickListener {
            if (MediaMonitorService.currentState.isRadio) {
                launchBtMusicPlayer()
            } else {
                launchPackage("${cfg.radioPackage}")
            }
        }
        // Long-press the shared Media Card to grant Notification Listener permission for BT & NavRadio+
        findViewById<View>(R.id.rightMusicCard).setOnLongClickListener {
            startActivity(Intent(Settings.ACTION_NOTIFICATION_LISTENER_SETTINGS))
            true
        }

        MediaMonitorService.setStateListener { state ->
            runOnUiThread {
                txtMediaSourceBadge.text = if (state.isRadio) "NavRadio+" else "BT Music"
                imgMediaSourceIcon.setImageResource(
                    if (state.isRadio) R.drawable.ic_dock_radio else R.drawable.ic_dock_bluetooth
                )
                txtTrackTitle.text = state.title
                txtTrackArtist.text = state.artist
                btnMediaPlayPause.setImageResource(
                    if (state.isPlaying) R.drawable.ic_media_pause else R.drawable.ic_media_play
                )
            }
        }
    }

    private fun setupAppDrawer() {
        findViewById<Button>(R.id.btnCloseDrawer).setOnClickListener {
            appDrawerOverlay.visibility = View.GONE
        }
        appDrawerRecycler.layoutManager = GridLayoutManager(this, 6)
        val mainIntent = Intent(Intent.ACTION_MAIN, null).addCategory(Intent.CATEGORY_LAUNCHER)
        val apps = packageManager.queryIntentActivities(mainIntent, 0)
            .sortedBy { it.loadLabel(packageManager).toString().lowercase() }

        appDrawerRecycler.adapter = object : RecyclerView.Adapter<RecyclerView.ViewHolder>() {
            override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): RecyclerView.ViewHolder {
                val cell = LinearLayout(parent.context).apply {
                    orientation = LinearLayout.VERTICAL
                    gravity = android.view.Gravity.CENTER
                    setPadding(10, 12, 10, 12)
                    setBackgroundResource(R.drawable.bg_glass_card)
                    layoutParams = ViewGroup.MarginLayoutParams(
                        ViewGroup.LayoutParams.MATCH_PARENT,
                        120
                    ).apply { setMargins(8, 8, 8, 8) }
                }
                val icon = ImageView(parent.context).apply {
                    id = android.R.id.icon
                    layoutParams = LinearLayout.LayoutParams(52, 52)
                }
                val label = TextView(parent.context).apply {
                    id = android.R.id.text1
                    textSize = 12f
                    maxLines = 1
                    setTextColor(Color.parseColor("${palette.textPrimary}"))
                    gravity = android.view.Gravity.CENTER
                }
                cell.addView(icon)
                cell.addView(label)
                return object : RecyclerView.ViewHolder(cell) {}
            }

            override fun getItemCount() = apps.size

            override fun onBindViewHolder(holder: RecyclerView.ViewHolder, position: Int) {
                val info = apps[position]
                val icon = holder.itemView.findViewById<ImageView>(android.R.id.icon)
                val label = holder.itemView.findViewById<TextView>(android.R.id.text1)
                icon.setImageDrawable(info.loadIcon(packageManager))
                label.text = info.loadLabel(packageManager)
                holder.itemView.setOnClickListener {
                    appDrawerOverlay.visibility = View.GONE
                    launchComponent(info.activityInfo.packageName, info.activityInfo.name)
                }
            }
        }
    }

    @SuppressLint("MissingPermission")
    private fun requestGpsIfNeeded() {
        if (ContextCompat.checkSelfPermission(this, Manifest.permission.ACCESS_FINE_LOCATION)
            != PackageManager.PERMISSION_GRANTED
        ) {
            ActivityCompat.requestPermissions(
                this,
                arrayOf(Manifest.permission.ACCESS_FINE_LOCATION),
                REQ_LOCATION_PERM
            )
            return
        }
        locationManager = getSystemService(Context.LOCATION_SERVICE) as LocationManager
        locationManager?.requestLocationUpdates(LocationManager.GPS_PROVIDER, 1000L, 2f, this)
    }

    override fun onLocationChanged(location: Location) {
        lastLocation = location
        val rawSpeed = if (useMph) location.speed * 2.23694f else location.speed * 3.6f
        txtSpeed.text = rawSpeed.toInt().toString()
        val pt = GeoPoint(location.latitude, location.longitude)
        mapView.controller.animateTo(pt)
        if (carMarker == null) {
            carMarker = Marker(mapView).apply {
                setAnchor(Marker.ANCHOR_CENTER, Marker.ANCHOR_CENTER)
                title = "Vehicle"
            }
            mapView.overlays.add(carMarker)
        }
        carMarker?.position = pt
        mapView.invalidate()
    }

    @Deprecated("Deprecated in Java")
    override fun onStatusChanged(provider: String?, status: Int, extras: Bundle?) {}
    override fun onProviderEnabled(provider: String) {}
    override fun onProviderDisabled(provider: String) {}
}
`;

  const dockButtonsXml = slots
    .map(
      (s) => `        <ImageButton
            android:id="@+id/dockSlot${s.slotIndex}"
            android:layout_width="0dp"
            android:layout_height="match_parent"
            android:layout_weight="1"
            android:background="?attr/selectableItemBackgroundBorderless"
            android:contentDescription="${s.label}"
            android:padding="14dp"
            android:scaleType="fitCenter"
            android:src="@drawable/${getAndroidDrawableName(s.iconKey)}" />`
    )
    .join('\n\n');

  const overlayBgHex = `#EB${palette.background.replace('#', '')}`;
  const cardAlphaHex = `#4D${palette.cardBg.replace('#', '')}`;
  const borderAlphaHex = `#38${palette.border.replace('#', '')}`;

  const activityMainXml = `<?xml version="1.0" encoding="utf-8"?>
<FrameLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:background="@drawable/bg_wallpaper_stock">

    <!-- Stock-Matched 1280x720 3-Column Glass Layout + 7-Icon Bottom Dock -->
    <LinearLayout
        android:layout_width="match_parent"
        android:layout_height="match_parent"
        android:orientation="vertical"
        android:paddingTop="14dp">

        <!-- Main Card Row -->
        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="0dp"
            android:layout_weight="1"
            android:orientation="horizontal"
            android:paddingHorizontal="18dp"
            android:paddingBottom="10dp">

            <!-- LEFT HERO CARD (~35%): 2008 Ford Fusion Highway + GPS Speedometer / Tap for CoMaps PiP -->
            <FrameLayout
                android:id="@+id/leftHeroCard"
                android:layout_width="0dp"
                android:layout_height="match_parent"
                android:layout_marginEnd="14dp"
                android:layout_weight="35"
                android:background="@drawable/bg_left_hero_card"
                android:clipToOutline="true">

                <ImageView
                    android:id="@+id/imgFusionRoad"
                    android:layout_width="match_parent"
                    android:layout_height="match_parent"
                    android:contentDescription="2008 Ford Fusion Highway"
                    android:scaleType="centerCrop"
                    android:src="@drawable/bg_fusion_2008_road" />

                <org.osmdroid.views.MapView
                    android:id="@+id/osmMapView"
                    android:layout_width="match_parent"
                    android:layout_height="match_parent"
                    android:visibility="${cfg.leftCardMode === 'comaps-map' ? 'visible' : 'gone'}" />

                <LinearLayout
                    android:layout_width="match_parent"
                    android:layout_height="wrap_content"
                    android:layout_gravity="top|center_horizontal"
                    android:gravity="center"
                    android:orientation="vertical"
                    android:paddingTop="28dp">

                    <TextView
                        android:id="@+id/txtGpsSpeed"
                        android:layout_width="wrap_content"
                        android:layout_height="wrap_content"
                        android:text="0"
                        android:textColor="@color/launcher_text_primary"
                        android:textSize="54sp"
                        android:textStyle="bold" />

                    <TextView
                        android:id="@+id/txtGpsUnit"
                        android:layout_width="wrap_content"
                        android:layout_height="wrap_content"
                        android:text="${cfg.speedUnit === 'MPH' ? 'mph' : 'km/h'}"
                        android:textColor="@color/launcher_text_secondary"
                        android:textSize="16sp" />
                </LinearLayout>

                <TextView
                    android:layout_width="wrap_content"
                    android:layout_height="wrap_content"
                    android:layout_gravity="bottom|center_horizontal"
                    android:layout_marginBottom="16dp"
                    android:text="Tap for CoMaps PiP"
                    android:textColor="@color/launcher_text_secondary"
                    android:textSize="12sp" />
            </FrameLayout>

            <!-- RIGHT 65%: Top (Clock + BT/Widget | Music Card) + Bottom (Quick App Shortcut Row) -->
            <LinearLayout
                android:layout_width="0dp"
                android:layout_height="match_parent"
                android:layout_weight="65"
                android:orientation="vertical">

                <!-- Upper Row: Middle Column (Clock + BT/Widget) + Right Music Card -->
                <LinearLayout
                    android:layout_width="match_parent"
                    android:layout_height="0dp"
                    android:layout_marginBottom="12dp"
                    android:layout_weight="72"
                    android:orientation="horizontal">

                    <!-- MIDDLE COLUMN: Clock Card + BT Connected / NavRadio+ Widget Card -->
                    <LinearLayout
                        android:layout_width="0dp"
                        android:layout_height="match_parent"
                        android:layout_marginEnd="14dp"
                        android:layout_weight="50"
                        android:orientation="vertical">

                        <!-- Clock & Date Frosted Card -->
                        <LinearLayout
                            android:layout_width="match_parent"
                            android:layout_height="0dp"
                            android:layout_marginBottom="12dp"
                            android:layout_weight="52"
                            android:background="@drawable/bg_glass_card"
                            android:gravity="center"
                            android:orientation="vertical"
                            android:paddingHorizontal="12dp"
                            android:paddingVertical="10dp">

                            <LinearLayout
                                android:layout_width="wrap_content"
                                android:layout_height="wrap_content"
                                android:gravity="bottom"
                                android:orientation="horizontal">

                                <TextView
                                    android:id="@+id/txtClockTime"
                                    android:layout_width="wrap_content"
                                    android:layout_height="wrap_content"
                                    android:includeFontPadding="false"
                                    android:maxLines="1"
                                    android:text="01:13"
                                    android:textColor="@color/launcher_text_primary"
                                    android:textSize="54sp"
                                    android:textStyle="bold" />

                                <TextView
                                    android:id="@+id/txtClockAmPm"
                                    android:layout_width="wrap_content"
                                    android:layout_height="wrap_content"
                                    android:layout_marginStart="6dp"
                                    android:layout_marginBottom="5dp"
                                    android:includeFontPadding="false"
                                    android:maxLines="1"
                                    android:text="PM"
                                    android:textColor="@color/launcher_text_secondary"
                                    android:textSize="22sp"
                                    android:textStyle="bold" />
                            </LinearLayout>

                            <LinearLayout
                                android:layout_width="match_parent"
                                android:layout_height="wrap_content"
                                android:layout_marginTop="6dp"
                                android:gravity="center_horizontal"
                                android:orientation="vertical">

                                <TextView
                                    android:id="@+id/txtClockDate"
                                    android:layout_width="match_parent"
                                    android:layout_height="wrap_content"
                                    android:ellipsize="end"
                                    android:gravity="center"
                                    android:includeFontPadding="false"
                                    android:maxLines="1"
                                    android:text="15 December 2026"
                                    android:textColor="@color/launcher_text_primary"
                                    android:textSize="24sp"
                                    android:textStyle="bold" />

                                <TextView
                                    android:id="@+id/txtClockWeekday"
                                    android:layout_width="match_parent"
                                    android:layout_height="wrap_content"
                                    android:layout_marginTop="3dp"
                                    android:ellipsize="end"
                                    android:gravity="center"
                                    android:includeFontPadding="false"
                                    android:maxLines="1"
                                    android:text="Tuesday"
                                    android:textColor="@color/launcher_text_secondary"
                                    android:textSize="21sp" />
                            </LinearLayout>
                        </LinearLayout>

                        <!-- BT Connected / Bindable NavRadio+ Widget Card (Long-press to bind widget) -->
                        <FrameLayout
                            android:id="@+id/middleStatusCard"
                            android:layout_width="match_parent"
                            android:layout_height="0dp"
                            android:layout_weight="48"
                            android:background="@drawable/bg_glass_card"
                            android:padding="12dp">

                            <FrameLayout
                                android:id="@+id/widgetHostContainer"
                                android:layout_width="match_parent"
                                android:layout_height="match_parent">

                                <LinearLayout
                                    android:layout_width="match_parent"
                                    android:layout_height="match_parent"
                                    android:gravity="center"
                                    android:orientation="vertical">

                                    <TextView
                                        android:layout_width="wrap_content"
                                        android:layout_height="wrap_content"
                                        android:gravity="center"
                                        android:text="BT Connected"
                                        android:textColor="@color/launcher_text_primary"
                                        android:textSize="26sp"
                                        android:textStyle="bold" />

                                    <TextView
                                        android:layout_width="wrap_content"
                                        android:layout_height="wrap_content"
                                        android:layout_marginTop="6dp"
                                        android:gravity="center"
                                        android:text="Tap for Bluetooth"
                                        android:textColor="@color/launcher_text_secondary"
                                        android:textSize="17sp" />
                                </LinearLayout>
                            </FrameLayout>
                        </FrameLayout>
                    </LinearLayout>

                    <!-- RIGHT HERO CARD: Shared Dynamic Bluetooth Music & NavRadio+ Card -->
                    <LinearLayout
                        android:id="@+id/rightMusicCard"
                        android:layout_width="0dp"
                        android:layout_height="match_parent"
                        android:layout_weight="50"
                        android:background="@drawable/bg_music_card"
                        android:gravity="center_horizontal"
                        android:orientation="vertical"
                        android:padding="14dp">

                        <LinearLayout
                            android:id="@+id/btnMediaSourceSwitch"
                            android:layout_width="wrap_content"
                            android:layout_height="wrap_content"
                            android:layout_gravity="start"
                            android:background="?attr/selectableItemBackground"
                            android:gravity="center_vertical"
                            android:orientation="horizontal"
                            android:paddingHorizontal="6dp"
                            android:paddingVertical="4dp">

                            <ImageView
                                android:id="@+id/imgMediaSourceIcon"
                                android:layout_width="22dp"
                                android:layout_height="22dp"
                                android:contentDescription="Active Audio Source"
                                android:src="@drawable/ic_dock_bluetooth" />

                            <TextView
                                android:id="@+id/txtMediaSourceBadge"
                                android:layout_width="wrap_content"
                                android:layout_height="wrap_content"
                                android:layout_marginStart="8dp"
                                android:text="BT Music"
                                android:textColor="@color/launcher_text_primary"
                                android:textSize="18sp"
                                android:textStyle="bold" />
                        </LinearLayout>

                        <View
                            android:layout_width="match_parent"
                            android:layout_height="0dp"
                            android:layout_weight="1" />

                        <TextView
                            android:id="@+id/txtTrackTitle"
                            android:layout_width="match_parent"
                            android:layout_height="wrap_content"
                            android:ellipsize="end"
                            android:gravity="center"
                            android:maxLines="2"
                            android:text="Hyperventilating"
                            android:textColor="@color/launcher_text_primary"
                            android:textSize="32sp"
                            android:textStyle="bold" />

                        <TextView
                            android:id="@+id/txtTrackArtist"
                            android:layout_width="match_parent"
                            android:layout_height="wrap_content"
                            android:layout_marginTop="6dp"
                            android:ellipsize="end"
                            android:gravity="center"
                            android:maxLines="1"
                            android:text="Voyager"
                            android:textColor="@color/launcher_text_secondary"
                            android:textSize="22sp" />

                        <View
                            android:layout_width="match_parent"
                            android:layout_height="0dp"
                            android:layout_weight="1" />

                        <LinearLayout
                            android:layout_width="match_parent"
                            android:layout_height="64dp"
                            android:gravity="center"
                            android:orientation="horizontal">

                            <ImageButton
                                android:id="@+id/btnMediaPrev"
                                android:layout_width="48dp"
                                android:layout_height="48dp"
                                android:background="?attr/selectableItemBackgroundBorderless"
                                android:contentDescription="Previous"
                                android:padding="10dp"
                                android:scaleType="fitCenter"
                                android:src="@drawable/ic_media_prev" />

                            <ImageButton
                                android:id="@+id/btnMediaPlayPause"
                                android:layout_width="60dp"
                                android:layout_height="60dp"
                                android:layout_marginHorizontal="24dp"
                                android:background="@drawable/bg_play_circle"
                                android:contentDescription="Play or Pause"
                                android:padding="15dp"
                                android:scaleType="fitCenter"
                                android:src="@drawable/ic_media_pause" />

                            <ImageButton
                                android:id="@+id/btnMediaNext"
                                android:layout_width="48dp"
                                android:layout_height="48dp"
                                android:background="?attr/selectableItemBackgroundBorderless"
                                android:contentDescription="Next"
                                android:padding="10dp"
                                android:scaleType="fitCenter"
                                android:src="@drawable/ic_media_next" />
                        </LinearLayout>
                    </LinearLayout>
                </LinearLayout>

                <!-- Lower Quick App Shortcut Row (4 Apps + "+" Customize Button) -->
                <LinearLayout
                    android:layout_width="match_parent"
                    android:layout_height="0dp"
                    android:layout_weight="28"
                    android:gravity="center_vertical"
                    android:orientation="horizontal">

                    <LinearLayout
                        android:id="@+id/quickSlot0"
                        android:layout_width="0dp"
                        android:layout_height="match_parent"
                        android:layout_weight="1"
                        android:gravity="center"
                        android:orientation="vertical">

                        <ImageView
                            android:id="@+id/quickIcon0"
                            android:layout_width="50dp"
                            android:layout_height="50dp"
                            android:background="@drawable/bg_glass_card"
                            android:padding="10dp"
                            android:src="@drawable/ic_dock_bluetooth" />

                        <TextView
                            android:id="@+id/quickLabel0"
                            android:layout_width="wrap_content"
                            android:layout_height="wrap_content"
                            android:layout_marginTop="4dp"
                            android:ellipsize="end"
                            android:maxLines="1"
                            android:text="BT Music"
                            android:textColor="@color/launcher_text_primary"
                            android:textSize="12sp" />
                    </LinearLayout>

                    <LinearLayout
                        android:id="@+id/quickSlot1"
                        android:layout_width="0dp"
                        android:layout_height="match_parent"
                        android:layout_weight="1"
                        android:gravity="center"
                        android:orientation="vertical">

                        <ImageView
                            android:id="@+id/quickIcon1"
                            android:layout_width="50dp"
                            android:layout_height="50dp"
                            android:background="@drawable/bg_glass_card"
                            android:padding="10dp"
                            android:src="@drawable/ic_dock_carlink" />

                        <TextView
                            android:id="@+id/quickLabel1"
                            android:layout_width="wrap_content"
                            android:layout_height="wrap_content"
                            android:layout_marginTop="4dp"
                            android:ellipsize="end"
                            android:maxLines="1"
                            android:text="ZLINK5"
                            android:textColor="@color/launcher_text_primary"
                            android:textSize="12sp" />
                    </LinearLayout>

                    <LinearLayout
                        android:id="@+id/quickSlot2"
                        android:layout_width="0dp"
                        android:layout_height="match_parent"
                        android:layout_weight="1"
                        android:gravity="center"
                        android:orientation="vertical">

                        <ImageView
                            android:id="@+id/quickIcon2"
                            android:layout_width="50dp"
                            android:layout_height="50dp"
                            android:background="@drawable/bg_glass_card"
                            android:padding="10dp"
                            android:src="@drawable/ic_dock_radio" />

                        <TextView
                            android:id="@+id/quickLabel2"
                            android:layout_width="wrap_content"
                            android:layout_height="wrap_content"
                            android:layout_marginTop="4dp"
                            android:ellipsize="end"
                            android:maxLines="1"
                            android:text="NavRadio+"
                            android:textColor="@color/launcher_text_primary"
                            android:textSize="12sp" />
                    </LinearLayout>

                    <LinearLayout
                        android:id="@+id/quickSlotAdd"
                        android:layout_width="0dp"
                        android:layout_height="match_parent"
                        android:layout_weight="1"
                        android:gravity="center"
                        android:orientation="vertical">

                        <TextView
                            android:layout_width="50dp"
                            android:layout_height="50dp"
                            android:background="@drawable/bg_glass_card"
                            android:gravity="center"
                            android:text="+"
                            android:textColor="@color/launcher_text_primary"
                            android:textSize="26sp" />

                        <TextView
                            android:layout_width="wrap_content"
                            android:layout_height="wrap_content"
                            android:layout_marginTop="4dp"
                            android:text="Add App"
                            android:textColor="@color/launcher_text_secondary"
                            android:textSize="12sp" />
                    </LinearLayout>

                    <LinearLayout
                        android:id="@+id/quickSlot3"
                        android:layout_width="0dp"
                        android:layout_height="match_parent"
                        android:layout_weight="1"
                        android:gravity="center"
                        android:orientation="vertical">

                        <ImageView
                            android:id="@+id/quickIcon3"
                            android:layout_width="50dp"
                            android:layout_height="50dp"
                            android:background="@drawable/bg_glass_card"
                            android:padding="10dp"
                            android:src="@drawable/ic_dock_settings" />

                        <TextView
                            android:id="@+id/quickLabel3"
                            android:layout_width="wrap_content"
                            android:layout_height="wrap_content"
                            android:layout_marginTop="4dp"
                            android:ellipsize="end"
                            android:maxLines="1"
                            android:text="Settings"
                            android:textColor="@color/launcher_text_primary"
                            android:textSize="12sp" />
                    </LinearLayout>
                </LinearLayout>
            </LinearLayout>
        </LinearLayout>

        <!-- BOTTOM 7-ICON DOCK BAR (Tap to Launch · Long-Press Any Icon to Customize) -->
        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="72dp"
            android:background="@color/launcher_dock_bg"
            android:gravity="center_vertical"
            android:orientation="horizontal"
            android:paddingHorizontal="20dp">

${dockButtonsXml}
        </LinearLayout>
    </LinearLayout>

    <!-- Full-Screen App Drawer Overlay -->
    <LinearLayout
        android:id="@+id/appDrawerOverlay"
        android:layout_width="match_parent"
        android:layout_height="match_parent"
        android:background="${overlayBgHex}"
        android:orientation="vertical"
        android:padding="20dp"
        android:visibility="gone">

        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:gravity="center_vertical"
            android:orientation="horizontal">

            <TextView
                android:layout_width="0dp"
                android:layout_height="wrap_content"
                android:layout_weight="1"
                android:text="Installed Apps (Long-press any bottom dock icon to pin)"
                android:textColor="@color/launcher_text_primary"
                android:textSize="18sp"
                android:textStyle="bold" />

            <Button
                android:id="@+id/btnCloseDrawer"
                android:layout_width="wrap_content"
                android:layout_height="44dp"
                android:backgroundTint="@color/launcher_accent"
                android:text="Close"
                android:textAllCaps="false"
                android:textColor="@color/launcher_accent_text"
                android:textStyle="bold" />
        </LinearLayout>

        <androidx.recyclerview.widget.RecyclerView
            android:id="@+id/appDrawerRecycler"
            android:layout_width="match_parent"
            android:layout_height="0dp"
            android:layout_marginTop="14dp"
            android:layout_weight="1" />
    </LinearLayout>
</FrameLayout>
`;

  const colorsXml = `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="launcher_bg">${palette.background}</color>
    <color name="launcher_bg_start">${palette.bgGradientStart}</color>
    <color name="launcher_bg_end">${palette.bgGradientEnd}</color>
    <color name="launcher_dock_bg">#88${palette.dockBg.replace('#', '')}</color>
    <color name="launcher_card_bg">${cardAlphaHex}</color>
    <color name="launcher_surface_alt">${palette.surfaceAlt}</color>
    <color name="launcher_border">${borderAlphaHex}</color>
    <color name="launcher_accent">${palette.accent}</color>
    <color name="launcher_accent_soft">${palette.accentSoft}</color>
    <color name="launcher_accent_text">${palette.accentText}</color>
    <color name="launcher_text_primary">${palette.textPrimary}</color>
    <color name="launcher_text_secondary">${palette.textSecondary}</color>
</resources>
`;

  const themesXml = `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <style name="Theme.ZA001CarLauncher" parent="Theme.MaterialComponents.DayNight.NoActionBar">
        <item name="colorPrimary">@color/launcher_accent</item>
        <item name="colorAccent">@color/launcher_accent</item>
        <item name="android:windowBackground">@color/launcher_bg</item>
        <item name="android:statusBarColor">@color/launcher_bg_start</item>
        <item name="android:navigationBarColor">@color/launcher_bg</item>
    </style>
</resources>
`;

  const shapeDrawables: ZipFileEntry[] = [
    {
      path: 'app/src/main/res/drawable/bg_wallpaper_stock.xml',
      content: `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android"
    android:shape="rectangle">
    <gradient
        android:angle="315"
        android:startColor="@color/launcher_bg_start"
        android:centerColor="@color/launcher_bg"
        android:endColor="@color/launcher_bg_end"
        android:type="linear" />
</shape>
`,
    },
    {
      path: 'app/src/main/res/drawable/bg_glass_card.xml',
      content: `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android"
    android:shape="rectangle">
    <solid android:color="@color/launcher_card_bg" />
    <stroke android:width="1dp" android:color="@color/launcher_border" />
    <corners android:radius="18dp" />
</shape>
`,
    },
    {
      path: 'app/src/main/res/drawable/bg_left_hero_card.xml',
      content: `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android"
    android:shape="rectangle">
    <gradient
        android:angle="270"
        android:startColor="@color/launcher_surface_alt"
        android:centerColor="@color/launcher_bg_end"
        android:endColor="@color/launcher_accent"
        android:type="linear" />
    <stroke android:width="1dp" android:color="@color/launcher_border" />
    <corners android:radius="18dp" />
</shape>
`,
    },
    {
      path: 'app/src/main/res/drawable/bg_music_card.xml',
      content: `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android"
    android:shape="rectangle">
    <gradient
        android:angle="315"
        android:startColor="@color/launcher_accent_soft"
        android:endColor="@color/launcher_surface_alt"
        android:type="linear" />
    <stroke android:width="1dp" android:color="@color/launcher_border" />
    <corners android:radius="18dp" />
</shape>
`,
    },
    {
      path: 'app/src/main/res/drawable/bg_play_circle.xml',
      content: `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android"
    android:shape="oval">
    <solid android:color="#FFFFFF" />
</shape>
`,
    },
  ];

  const iconFill = palette.textPrimary;
  const playIconFill = palette.background;

  const drawables: ZipFileEntry[] = [
    ...shapeDrawables,
    {
      path: 'app/src/main/res/drawable/ic_dock_navigation.xml',
      content: vectorDrawableXml(
        'M12,2L4.5,20.29l0.71,0.71L12,18l6.79,3l0.71,-0.71z',
        iconFill
      ),
    },
    {
      path: 'app/src/main/res/drawable/ic_dock_bluetooth.xml',
      content: vectorDrawableXml(
        'M17.71,7.71L12,2h-1v7.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L11,14.41V22h1l5.71,-5.71L13.41,12L17.71,7.71zM13,5.83l1.88,1.88L13,9.59V5.83zM14.88,16.29L13,18.17v-3.76L14.88,16.29z',
        iconFill
      ),
    },
    {
      path: 'app/src/main/res/drawable/ic_dock_apps.xml',
      content: vectorDrawableXml(
        'M4,8h4V4H4v4zM10,20h4v-4h-4v4zM4,20h4v-4H4v4zM4,14h4v-4H4v4zM10,14h4v-4h-4v4zM16,4v4h4V4h-4zM10,8h4V4h-4v4zM16,14h4v-4h-4v4zM16,20h4v-4h-4v4z',
        iconFill
      ),
    },
    {
      path: 'app/src/main/res/drawable/ic_dock_settings.xml',
      content: vectorDrawableXml(
        'M19.14,12.94c0.04,-0.3 0.06,-0.61 0.06,-0.94c0,-0.32 -0.02,-0.64 -0.07,-0.94l2.03,-1.58c0.18,-0.14 0.23,-0.41 0.12,-0.61l-1.92,-3.32c-0.12,-0.22 -0.37,-0.29 -0.59,-0.22l-2.39,0.96c-0.5,-0.38 -1.03,-0.7 -1.62,-0.94L14.4,2.81c-0.04,-0.24 -0.24,-0.41 -0.48,-0.41h-3.84c-0.24,0 -0.43,0.17 -0.47,0.41L9.25,5.35C8.66,5.59 8.12,5.92 7.63,6.29L5.24,5.33c-0.22,-0.08 -0.47,0 -0.59,0.22L2.74,8.87C2.62,9.08 2.66,9.34 2.86,9.48l2.03,1.58C4.84,11.36 4.8,11.69 4.8,12s0.02,0.64 0.07,0.94l-2.03,1.58c-0.18,0.14 -0.23,0.41 -0.12,0.61l1.92,3.32c0.12,0.22 0.37,0.29 0.59,0.22l2.39,-0.96c0.5,0.38 1.03,0.7 1.62,0.94l0.36,2.54c0.05,0.24 0.24,0.41 0.48,0.41h3.84c0.24,0 0.44,-0.17 0.47,-0.41l0.36,-2.54c0.59,-0.24 1.13,-0.56 1.62,-0.94l2.39,0.96c0.22,0.08 0.47,0 0.59,-0.22l1.92,-3.32c0.12,-0.22 0.07,-0.47 -0.12,-0.61L19.14,12.94zM12,15.6c-1.98,0 -3.6,-1.62 -3.6,-3.6s1.62,-3.6 3.6,-3.6s3.6,1.62 3.6,3.6S13.98,15.6 12,15.6z',
        iconFill
      ),
    },
    {
      path: 'app/src/main/res/drawable/ic_dock_radio.xml',
      content: vectorDrawableXml(
        'M3.24,6.15C2.51,6.43 2,7.17 2,8v12c0,1.1 0.89,2 2,2h16c1.11,0 2,-0.9 2,-2V8c0,-1.11 -0.89,-2 -2,-2H8.3l8.26,-3.34L15.88,1L3.24,6.15zM7,20c-1.66,0 -3,-1.34 -3,-3s1.34,-3 3,-3s3,1.34 3,3S8.66,20 7,20zM20,12h-2v-2h-2v2H4V8h16V12z',
        iconFill
      ),
    },
    {
      path: 'app/src/main/res/drawable/ic_dock_music.xml',
      content: vectorDrawableXml(
        'M12,3v10.55c-0.59,-0.34 -1.27,-0.55 -2,-0.55c-2.21,0 -4,1.79 -4,4s1.79,4 4,4s4,-1.79 4,-4V7h4V3H12z',
        iconFill
      ),
    },
    {
      path: 'app/src/main/res/drawable/ic_dock_video.xml',
      content: vectorDrawableXml(
        'M12,2C6.48,2 2,6.48 2,12s4.48,10 10,10s10,-4.48 10,-10S17.52,2 12,2zM12,6c1.1,0 2,0.9 2,2s-0.9,2 -2,2s-2,-0.9 -2,-2S10.9,6 12,6zM8,12c-1.1,0 -2,-0.9 -2,-2s0.9,-2 2,-2s2,0.9 2,2S9.1,12 8,12zM10,18c-1.1,0 -2,-0.9 -2,-2s0.9,-2 2,-2s2,0.9 2,2S11.1,18 10,18zM16,12c-1.1,0 -2,-0.9 -2,-2s0.9,-2 2,-2s2,0.9 2,2S17.1,12 16,12zM14,18c-1.1,0 -2,-0.9 -2,-2s0.9,-2 2,-2s2,0.9 2,2S15.1,18 14,18z',
        iconFill
      ),
    },
    {
      path: 'app/src/main/res/drawable/ic_dock_phone.xml',
      content: vectorDrawableXml(
        'M6.62,10.79c1.44,2.83 3.76,5.14 6.59,6.59l2.2,-2.2c0.27,-0.27 0.67,-0.36 1.02,-0.24c1.12,0.37 2.33,0.57 3.57,0.57c0.55,0 1,0.45 1,1V20c0,0.55 -0.45,1 -1,1c-9.39,0 -17,-7.61 -17,-17c0,-0.55 0.45,-1 1,-1h3.5c0.55,0 1,0.45 1,1c0,1.25 0.2,2.45 0.57,3.57c0.11,0.35 0.03,0.74 -0.25,1.02l-2.2,2.2z',
        iconFill
      ),
    },
    {
      path: 'app/src/main/res/drawable/ic_dock_carlink.xml',
      content: vectorDrawableXml(
        'M18.92,6.01C18.72,5.42 18.16,5 17.5,5h-11C5.84,5 5.29,5.42 5.08,6.01L3,12v8c0,0.55 0.45,1 1,1h1c0.55,0 1,-0.45 1,-1v-1h12v1c0,0.55 0.45,1 1,1h1c0.55,0 1,-0.45 1,-1v-8l-2.08,-5.99zM6.5,16c-0.83,0 -1.5,-0.67 -1.5,-1.5S5.67,13 6.5,13s1.5,0.67 1.5,1.5S7.33,16 6.5,16zM17.5,16c-0.83,0 -1.5,-0.67 -1.5,-1.5s0.67,-1.5 1.5,-1.5s1.5,0.67 1.5,1.5S18.33,16 17.5,16zM5,11l1.5,-4.5h11L19,11H5z',
        iconFill
      ),
    },
    {
      path: 'app/src/main/res/drawable/ic_dock_equalizer.xml',
      content: vectorDrawableXml(
        'M10,20h4V4h-4v16zM4,20h4v-8H4v8zM16,9v11h4V9h-4z',
        iconFill
      ),
    },
    {
      path: 'app/src/main/res/drawable/ic_media_prev.xml',
      content: vectorDrawableXml('M6,6h2v12H6zm3.5,6l8.5,6V6z', iconFill),
    },
    {
      path: 'app/src/main/res/drawable/ic_media_next.xml',
      content: vectorDrawableXml(
        'M6,18l8.5,-6L6,6v12zM16,6v12h2V6h-2z',
        iconFill
      ),
    },
    {
      path: 'app/src/main/res/drawable/ic_media_pause.xml',
      content: vectorDrawableXml('M6,19h4V5H6v14zm8,-14v14h4V5h-4z', playIconFill),
    },
    {
      path: 'app/src/main/res/drawable/ic_media_play.xml',
      content: vectorDrawableXml('M8,5v14l11,-7z', playIconFill),
    },
  ];

  const readmeMd = `# ${cfg.appName} (2008 Ford Fusion · UIS8581A / MCU ZA001 · 1280×720)

Custom automotive Android Home Launcher built to match your **1280×720 stock cobalt-violet 3-column glass layout** while adding:
- **2008 Ford Fusion Speedometer & CoMaps PiP** inside the left hero card (tap for CoMaps split-window, long-press for full screen)
- **Shared Dynamic Bluetooth Music + NavRadio+ Card** on the right that automatically switches based on whichever audio source is playing
- **BT Connected Card** in the middle that launches your head unit's Bluetooth connection app
- **Built-in Launcher Settings** from the Settings quick shortcut (toggle km/h vs mph, switch left card mode, grant Media/NavRadio+ access, reset dock)
- **7 Customizable Bottom Icon Dock Buttons** (tap to launch, **long-press any icon on the head unit to assign any installed app**)

## Build a Versioned Installable \`.apk\` on GitHub (No PC Required)
1. Unzip this folder and push/upload the files to a repository on [github.com](https://github.com).
2. GitHub Actions automatically runs **Build Versioned Launcher APK**, compiles \`${safeApkPrefix}-v1.0.<run>.apk\`, and publishes it under **Releases** (and as a workflow Artifact).
3. To publish a specific version number, either push a tag (e.g. \`git tag v1.2.0 && git push origin v1.2.0\`) or click **Actions → Build Versioned Launcher APK → Run workflow** and enter a custom \`version_name\`.
`;

  return [
    { path: '.github/workflows/build-apk.yml', content: githubWorkflowYml },
    { path: 'settings.gradle.kts', content: settingsGradle },
    { path: 'build.gradle.kts', content: rootBuildGradle },
    { path: 'gradle.properties', content: gradleProperties },
    { path: 'app/build.gradle.kts', content: appBuildGradle },
    { path: 'app/src/main/AndroidManifest.xml', content: androidManifest },
    {
      path: `app/src/main/java/${pkgPath}/MainActivity.kt`,
      content: mainActivityKt,
    },
    {
      path: `app/src/main/java/${pkgPath}/MediaMonitorService.kt`,
      content: mediaMonitorServiceKt,
    },
    {
      path: `app/src/main/java/${pkgPath}/AlbumArtFetcher.kt`,
      content: albumArtFetcherKt,
    },
    {
      path: `app/src/main/java/${pkgPath}/LauncherUpdater.kt`,
      content: launcherUpdaterKt,
    },
    {
      path: 'app/src/main/res/xml/update_file_paths.xml',
      content: updateFilePathsXml,
    },
    {
      path: 'app/src/main/res/layout/activity_main.xml',
      content: activityMainXml,
    },
    { path: 'app/src/main/res/values/colors.xml', content: colorsXml },
    { path: 'app/src/main/res/values/themes.xml', content: themesXml },
    ...drawables,
    { path: 'README.md', content: readmeMd },
  ];
}
