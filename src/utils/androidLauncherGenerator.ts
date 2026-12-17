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
export type CarGraphic = 'generic' | 'fusion';
export type HomeLayout = 'classic' | 'center-speed';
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
  | 'map'
  | 'bluetooth'
  | 'apps'
  | 'settings'
  | 'radio'
  | 'music'
  | 'headphones'
  | 'video'
  | 'phone'
  | 'zlink'
  | 'carlink'
  | 'equalizer'
  | 'home'
  | 'speed'
  | 'build'
  | 'camera'
  | 'mic'
  | 'messages'
  | 'weather'
  | 'compass'
  | 'fuel'
  | 'volume'
  | 'star'
  | 'tune';

export interface MaterialDockIconDef {
  key: DockIconKey;
  label: string;
  pathData: string;
}

export const MATERIAL_DOCK_ICONS: MaterialDockIconDef[] = [
  {
    key: 'navigation',
    label: 'Navigation',
    pathData: 'M12,2L4.5,20.29l0.71,0.71L12,18l6.79,3l0.71,-0.71z',
  },
  {
    key: 'map',
    label: 'Map',
    pathData:
      'M20.5,3l-0.16,0.03L15,5.1L9,3L3.36,4.9c-0.21,0.07 -0.36,0.25 -0.36,0.48V20.5c0,0.28 0.22,0.5 0.5,0.5l0.16,-0.03L9,18.9l6,2.1l5.64,-1.9c0.21,-0.07 0.36,-0.25 0.36,-0.48V3.5c0,-0.28 -0.22,-0.5 -0.5,-0.5zM15,19l-6,-2.11V5l6,2.11V19z',
  },
  {
    key: 'bluetooth',
    label: 'Bluetooth',
    pathData:
      'M17.71,7.71L12,2h-1v7.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L11,14.41V22h1l5.71,-5.71L13.41,12L17.71,7.71zM13,5.83l1.88,1.88L13,9.59V5.83zM14.88,16.29L13,18.17v-3.76L14.88,16.29z',
  },
  {
    key: 'apps',
    label: 'Apps Grid',
    pathData:
      'M4,8h4V4H4v4zM10,20h4v-4h-4v4zM4,20h4v-4H4v4zM4,14h4v-4H4v4zM10,14h4v-4h-4v4zM16,4v4h4V4h-4zM10,8h4V4h-4v4zM16,14h4v-4h-4v4zM16,20h4v-4h-4v4z',
  },
  {
    key: 'settings',
    label: 'Settings',
    pathData:
      'M19.14,12.94c0.04,-0.3 0.06,-0.61 0.06,-0.94c0,-0.32 -0.02,-0.64 -0.07,-0.94l2.03,-1.58c0.18,-0.14 0.23,-0.41 0.12,-0.61l-1.92,-3.32c-0.12,-0.22 -0.37,-0.29 -0.59,-0.22l-2.39,0.96c-0.5,-0.38 -1.03,-0.7 -1.62,-0.94L14.4,2.81c-0.04,-0.24 -0.24,-0.41 -0.48,-0.41h-3.84c-0.24,0 -0.43,0.17 -0.47,0.41L9.25,5.35C8.66,5.59 8.12,5.92 7.63,6.29L5.24,5.33c-0.22,-0.08 -0.47,0 -0.59,0.22L2.74,8.87C2.62,9.08 2.66,9.34 2.86,9.48l2.03,1.58C4.84,11.36 4.8,11.69 4.8,12s0.02,0.64 0.07,0.94l-2.03,1.58c-0.18,0.14 -0.23,0.41 -0.12,0.61l1.92,3.32c0.12,0.22 0.37,0.29 0.59,0.22l2.39,-0.96c0.5,0.38 1.03,0.7 1.62,0.94l0.36,2.54c0.05,0.24 0.24,0.41 0.48,0.41h3.84c0.24,0 0.44,-0.17 0.47,-0.41l0.36,-2.54c0.59,-0.24 1.13,-0.56 1.62,-0.94l2.39,0.96c0.22,0.08 0.47,0 0.59,-0.22l1.92,-3.32c0.12,-0.22 0.07,-0.47 -0.12,-0.61L19.14,12.94zM12,15.6c-1.98,0 -3.6,-1.62 -3.6,-3.6s1.62,-3.6 3.6,-3.6s3.6,1.62 3.6,3.6S13.98,15.6 12,15.6z',
  },
  {
    key: 'radio',
    label: 'Radio',
    pathData:
      'M3.24,6.15C2.51,6.43 2,7.17 2,8v12c0,1.1 0.89,2 2,2h16c1.11,0 2,-0.9 2,-2V8c0,-1.11 -0.89,-2 -2,-2H8.3l8.26,-3.34L15.88,1L3.24,6.15zM7,20c-1.66,0 -3,-1.34 -3,-3s1.34,-3 3,-3s3,1.34 3,3S8.66,20 7,20zM20,12h-2v-2h-2v2H4V8h16V12z',
  },
  {
    key: 'music',
    label: 'Music',
    pathData:
      'M12,3v10.55c-0.59,-0.34 -1.27,-0.55 -2,-0.55c-2.21,0 -4,1.79 -4,4s1.79,4 4,4s4,-1.79 4,-4V7h4V3H12z',
  },
  {
    key: 'headphones',
    label: 'Headphones',
    pathData:
      'M12,3c-4.97,0 -9,4.03 -9,9v7c0,1.1 0.9,2 2,2h4v-8H5v-1c0,-3.87 3.13,-7 7,-7s7,3.13 7,7v1h-4v8h4c1.1,0 2,-0.9 2,-2v-7c0,-4.97 -4.03,-9 -9,-9z',
  },
  {
    key: 'video',
    label: 'Video',
    pathData:
      'M18,4l2,4h-3l-2,-4h-2l2,4h-3l-2,-4H8l2,4H7L5,4H4c-1.1,0 -1.99,0.9 -1.99,2L2,18c0,1.1 0.9,2 2,2h16c1.1,0 2,-0.9 2,-2V4h-4z',
  },
  {
    key: 'phone',
    label: 'Phone',
    pathData:
      'M6.62,10.79c1.44,2.83 3.76,5.14 6.59,6.59l2.2,-2.2c0.27,-0.27 0.67,-0.36 1.02,-0.24c1.12,0.37 2.33,0.57 3.57,0.57c0.55,0 1,0.45 1,1V20c0,0.55 -0.45,1 -1,1c-9.39,0 -17,-7.61 -17,-17c0,-0.55 0.45,-1 1,-1h3.5c0.55,0 1,0.45 1,1c0,1.25 0.2,2.45 0.57,3.57c0.11,0.35 0.03,0.74 -0.25,1.02l-2.2,2.2z',
  },
  {
    key: 'zlink',
    label: 'ZLINK',
    pathData:
      'M19,3H5c-1.1,0 -2,0.9 -2,2v14c0,1.1 0.9,2 2,2h14c1.1,0 2,-0.9 2,-2V5c0,-1.1 -0.9,-2 -2,-2zM7.5,7h9v2.2l-5.7,5.6h5.7V17h-9v-2.2l5.7,-5.6H7.5V7z',
  },
  {
    key: 'carlink',
    label: 'Car',
    pathData:
      'M18.92,6.01C18.72,5.42 18.16,5 17.5,5h-11C5.84,5 5.29,5.42 5.08,6.01L3,12v8c0,0.55 0.45,1 1,1h1c0.55,0 1,-0.45 1,-1v-1h12v1c0,0.55 0.45,1 1,1h1c0.55,0 1,-0.45 1,-1v-8l-2.08,-5.99zM6.5,16c-0.83,0 -1.5,-0.67 -1.5,-1.5S5.67,13 6.5,13s1.5,0.67 1.5,1.5S7.33,16 6.5,16zM17.5,16c-0.83,0 -1.5,-0.67 -1.5,-1.5s0.67,-1.5 1.5,-1.5s1.5,0.67 1.5,1.5S18.33,16 17.5,16zM5,11l1.5,-4.5h11L19,11H5z',
  },
  {
    key: 'equalizer',
    label: 'Equalizer',
    pathData: 'M10,20h4V4h-4v16zM4,20h4v-8H4v8zM16,9v11h4V9h-4z',
  },
  {
    key: 'home',
    label: 'Home',
    pathData: 'M10,20v-6h4v6h5v-8h3L12,3L2,12h3v8z',
  },
  {
    key: 'speed',
    label: 'Speed / OBD',
    pathData:
      'M20.38,8.57l-1.23,1.85a8,8 0 0,1 -0.22,7.58H5.07A8,8 0 0,1 15.58,6.85l1.85,-1.23A10,10 0 0,0 3.35,19a2,2 0 0,0 1.72,1h13.85a2,2 0 0,0 1.74,-1a10,10 0 0,0 -0.27,-10.44zM10.59,15.41a2,2 0 0,0 2.83,0l5.66,-8.49l-8.49,5.66a2,2 0 0,0 0,2.83z',
  },
  {
    key: 'build',
    label: 'Diagnostics',
    pathData:
      'M22.7,19l-9.1,-9.1c0.9,-2.3 0.4,-5 -1.5,-6.9c-2,-2 -5,-2.4 -7.4,-1.3L9,6L6,9L1.6,4.7C0.4,7.1 0.9,10.1 2.9,12.1c1.9,1.9 4.6,2.4 6.9,1.5l9.1,9.1c0.4,0.4 1,0.4 1.4,0l2.3,-2.3c0.5,-0.4 0.5,-1.1 0.1,-1.4z',
  },
  {
    key: 'camera',
    label: 'Dash Cam',
    pathData:
      'M17,10.5V7c0,-0.55 -0.45,-1 -1,-1H4c-0.55,0 -1,0.45 -1,1v10c0,0.55 0.45,1 1,1h12c0.55,0 1,-0.45 1,-1v-3.5l4,4v-11l-4,4z',
  },
  {
    key: 'mic',
    label: 'Voice',
    pathData:
      'M12,14c1.66,0 3,-1.34 3,-3V5c0,-1.66 -1.34,-3 -3,-3S9,3.34 9,5v6c0,1.66 1.34,3 3,3zM17.3,11c0,3 -2.54,5.1 -5.3,5.1S6.7,14 6.7,11H5c0,3.41 2.72,6.23 6,6.72V21h2v-3.28c3.28,-0.49 6,-3.31 6,-6.72h-1.7z',
  },
  {
    key: 'messages',
    label: 'Messages',
    pathData:
      'M20,2H4c-1.1,0 -2,0.9 -2,2v18l4,-4h14c1.1,0 2,-0.9 2,-2V4c0,-1.1 -0.9,-2 -2,-2zM6,9h12v2H6V9zm8,5H6v-2h8v2zm4,-6H6V6h12v2z',
  },
  {
    key: 'weather',
    label: 'Weather',
    pathData:
      'M6.76,4.84l-1.8,-1.79l-1.41,1.41l1.79,1.79l1.42,-1.41zM4,10.5H1v2h3v-2zM13,0.55h-2V3.5h2V0.55zM20.45,4.46l-1.41,-1.41l-1.79,1.79l1.41,1.41l1.79,-1.79zM17.24,18.16l1.79,1.8l1.41,-1.41l-1.8,-1.79l-1.4,1.4zM20,10.5v2h3v-2h-3zM12,5.5c-3.31,0 -6,2.69 -6,6s2.69,6 6,6s6,-2.69 6,-6s-2.69,-6 -6,-6zM11,22.45h2V19.5h-2v2.95zM3.55,18.54l1.41,1.41l1.79,-1.8l-1.41,-1.41l-1.79,1.8z',
  },
  {
    key: 'compass',
    label: 'Explore',
    pathData:
      'M12,10.9c-0.61,0 -1.1,0.49 -1.1,1.1s0.49,1.1 1.1,1.1s1.1,-0.49 1.1,-1.1s-0.49,-1.1 -1.1,-1.1zM12,2C6.48,2 2,6.48 2,12s4.48,10 10,10s10,-4.48 10,-10S17.52,2 12,2zM14.19,14.19L6,18l3.81,-8.19L18,6l-3.81,8.19z',
  },
  {
    key: 'fuel',
    label: 'Fuel',
    pathData:
      'M19.77,7.23l0.01,-0.01l-3.72,-3.72L15,4.56l2.11,2.11c-0.94,0.36 -1.61,1.26 -1.61,2.33c0,1.38 1.12,2.5 2.5,2.5c0.36,0 0.69,-0.08 1,-0.21v7.21c0,0.55 -0.45,1 -1,1s-1,-0.45 -1,-1V14c0,-1.1 -0.9,-2 -2,-2h-1V5c0,-1.1 -0.9,-2 -2,-2H6c-1.1,0 -2,0.9 -2,2v16h10v-7.5h1.5v5c0,1.38 1.12,2.5 2.5,2.5s2.5,-1.12 2.5,-2.5V9c0,-0.69 -0.28,-1.32 -0.73,-1.77zM12,10H6V5h6v5z',
  },
  {
    key: 'volume',
    label: 'Volume',
    pathData:
      'M3,9v6h4l5,5V4L7,9H3zM16.5,12c0,-1.77 -1.02,-3.29 -2.5,-4.03v8.05c1.48,-0.73 2.5,-2.25 2.5,-4.02zM14,3.23v2.06c2.89,0.86 5,3.54 5,6.71s-2.11,5.85 -5,6.71v2.06c4.01,-0.91 7,-4.49 7,-8.77s-2.99,-7.86 -7,-8.77z',
  },
  {
    key: 'star',
    label: 'Favorites',
    pathData:
      'M12,17.27L18.18,21l-1.64,-7.03L22,9.24l-7.19,-0.61L12,2L9.19,8.63L2,9.24l5.46,4.73L5.82,21z',
  },
  {
    key: 'tune',
    label: 'Tune / DSP',
    pathData:
      'M3,17v2h6v-2H3zM3,5v2h10V5H3zM13,21v-2h8v-2h-8v-2h-2v6h2zM7,9v2H3v2h4v2h2V9H7zM21,13v-2H11v2h10zM15,9h2V7h4V5h-4V3h-2v6z',
  },
];

export interface DockSlotConfig {
  slotIndex: number;
  presetId: string;
  label: string;
  packageName: string;
  iconKey: DockIconKey;
  actionType: 'app' | 'comaps' | 'drawer' | 'launcher-settings';
}

export interface DockAppPreset {
  id: string;
  label: string;
  packageName: string;
  iconKey: DockIconKey;
  actionType: 'app' | 'comaps' | 'drawer' | 'launcher-settings';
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
    id: 'launcher-options',
    label: 'Launcher Options',
    packageName: '__LAUNCHER_SETTINGS__',
    iconKey: 'settings',
    actionType: 'launcher-settings',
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
    iconKey: 'zlink',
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
  carGraphic?: CarGraphic;
  homeLayout?: HomeLayout;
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

function vectorDrawableXml(
  pathData: string,
  tintHex = '#FFFFFF',
  sizeDp = 48
): string {
  return `<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="${sizeDp}dp"
    android:height="${sizeDp}dp"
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

  // CoMaps PiP bounds are measured dynamically from leftHeroCard at runtime in MainActivity.kt

  const kotlinDockDefaults = slots
    .map((s) => {
      const resolvedPkg =
        s.actionType === 'comaps'
          ? cfg.comapsPackage
          : s.actionType === 'drawer'
          ? '__APP_DRAWER__'
          : s.actionType === 'launcher-settings'
          ? '__LAUNCHER_SETTINGS__'
          : s.packageName.trim() || 'com.android.settings';
      return `        DockSlotDefault(${s.slotIndex}, "${resolvedPkg}", R.drawable.${getAndroidDrawableName(
        s.iconKey
      )}, ${s.actionType === 'comaps'}, ${s.actionType === 'drawer'})`;
    })
    .join(',\n');

  const kotlinMaterialIconEntries = MATERIAL_DOCK_ICONS.map(
    (ic) => `        Triple("${ic.key}", "${ic.label}", R.drawable.${getAndroidDrawableName(ic.key)})`
  ).join(',\n');

  const top4Themes = STOCK_THEME_PRESETS.slice(0, 4);
  const kotlinThemePresets = top4Themes
    .map(
      (t) =>
        `        ThemePreset("${t.id}", "${t.name}", "${t.palette.background}", "${t.palette.bgGradientStart}", "${t.palette.bgGradientEnd}", "${t.palette.dockBg}", "${t.palette.cardBg}", "${t.palette.surfaceAlt}", "${t.palette.border}", "${t.palette.accent}", "${t.palette.accentSoft}")`
    )
    .join(',\n');
  const xmlEscape = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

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
    <uses-permission android:name="android.permission.BLUETOOTH" />
    <uses-permission android:name="android.permission.BLUETOOTH_ADMIN" />
    <uses-permission android:name="android.permission.BLUETOOTH_CONNECT" />
    <uses-permission android:name="android.permission.BLUETOOTH_SCAN" />
    <uses-permission android:name="android.permission.RECORD_AUDIO" />
    <uses-permission android:name="android.permission.MODIFY_AUDIO_SETTINGS" />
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
import android.content.ClipData
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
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
        versionTag: String = "",
        onProgress: (Int) -> Unit
    ): Result<File> = withContext(Dispatchers.IO) {
        val safeVer = versionTag.replace(Regex("[^A-Za-z0-9._-]"), "_").ifBlank { "latest" }
        val dir = File(context.cacheDir, "updates").apply { mkdirs() }
        val outFile = File(dir, "launcher-update-\$safeVer.apk")
        val tmpFile = File(dir, "launcher-update-\$safeVer.apk.tmp")

        var lastError: Exception? = null
        for (attempt in 1..2) {
            var activeConn: HttpURLConnection? = null
            try {
                if (tmpFile.exists()) tmpFile.delete()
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
                activeConn = conn ?: throw Exception("Too many redirects while downloading APK.")
                if (activeConn.responseCode != 200) {
                    throw Exception("Download failed (HTTP \${activeConn.responseCode}).")
                }

                val totalBytes = activeConn.contentLengthLong
                var downloaded = 0L
                activeConn.inputStream.use { input ->
                    FileOutputStream(tmpFile).use { output ->
                        val buf = ByteArray(16384)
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
                        try {
                            output.fd.sync()
                        } catch (_: Exception) {
                        }
                    }
                }

                if (totalBytes > 0 && downloaded != totalBytes) {
                    throw Exception("Incomplete APK download (\$downloaded / \$totalBytes bytes).")
                }
                if (!tmpFile.exists() || tmpFile.length() < 65536L) {
                    throw Exception("Downloaded APK file is empty or too small.")
                }

                // Atomic swap into final filename so PackageInstaller never reads a half-written file
                if (outFile.exists()) outFile.delete()
                if (!tmpFile.renameTo(outFile)) {
                    tmpFile.copyTo(outFile, overwrite = true)
                    tmpFile.delete()
                }

                // Verify APK archive integrity before handing off to Android PackageInstaller
                @Suppress("DEPRECATION")
                val pkgInfo = context.packageManager.getPackageArchiveInfo(outFile.absolutePath, 0)
                if (pkgInfo == null) {
                    outFile.delete()
                    throw Exception("Downloaded APK could not be verified.")
                }

                onProgress(100)
                return@withContext Result.success(outFile)
            } catch (e: Exception) {
                lastError = e
                if (tmpFile.exists()) tmpFile.delete()
            } finally {
                try {
                    activeConn?.disconnect()
                } catch (_: Exception) {
                }
            }
        }
        Result.failure(lastError ?: Exception("Failed to download APK."))
    }

    fun installApk(activity: Activity, apkFile: File): Boolean {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O &&
            !activity.packageManager.canRequestPackageInstalls()
        ) {
            val permIntent = Intent(
                Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                Uri.parse("package:\${activity.packageName}")
            )
            try {
                activity.startActivity(permIntent)
            } catch (_: Exception) {
                try {
                    permIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                    activity.startActivity(permIntent)
                } catch (_: Exception) {
                }
            }
            return false
        }

        val apkUri = FileProvider.getUriForFile(
            activity,
            "\${activity.packageName}.fileprovider",
            apkFile
        )
        // Launch in the foreground launcher task (no NEW_TASK) so Android 10 PackageInstaller's
        // InstallStart -> InstallStaging trampoline does not lose focus to HOME on cold start.
        val installIntent = Intent(Intent.ACTION_VIEW).apply {
            setDataAndType(apkUri, "application/vnd.android.package-archive")
            clipData = ClipData.newRawUri("Launcher Update", apkUri)
            addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
            putExtra(Intent.EXTRA_NOT_UNKNOWN_SOURCE, true)
            putExtra(Intent.EXTRA_INSTALLER_PACKAGE_NAME, activity.packageName)
        }

        // Explicitly grant URI read access to every PackageInstaller handler before cold start
        try {
            val handlers = activity.packageManager.queryIntentActivities(
                installIntent,
                PackageManager.MATCH_DEFAULT_ONLY
            )
            for (ri in handlers) {
                activity.grantUriPermission(
                    ri.activityInfo.packageName,
                    apkUri,
                    Intent.FLAG_GRANT_READ_URI_PERMISSION
                )
            }
        } catch (_: Exception) {
        }

        try {
            activity.startActivity(installIntent)
        } catch (_: Exception) {
            installIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            activity.startActivity(installIntent)
        }
        return true
    }

    fun cleanupDownloadedApks(
        context: Context,
        installedVersion: String,
        pendingVersion: String?
    ): Boolean {
        val updateFinished = pendingVersion.isNullOrBlank() ||
            !isNewerVersion(pendingVersion, installedVersion)
        val staleCutoffMs = System.currentTimeMillis() - 10L * 60L * 1000L
        var cleared = false
        val dirs = listOfNotNull(
            File(context.cacheDir, "updates"),
            context.externalCacheDir?.let { File(it, "updates") }
        )
        for (dir in dirs) {
            if (!dir.exists()) continue
            val files = dir.listFiles() ?: continue
            for (file in files) {
                if (file.isFile && file.name.endsWith(".apk", ignoreCase = true)) {
                    if (updateFinished || file.lastModified() < staleCutoffMs) {
                        if (file.delete()) cleared = true
                    }
                }
            }
        }
        return updateFinished || cleared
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

  const launcherPagerViewKt = `package ${cfg.packageId}

import android.content.Context
import android.util.AttributeSet
import android.view.MotionEvent
import android.view.VelocityTracker
import android.view.ViewConfiguration
import android.widget.HorizontalScrollView
import android.widget.LinearLayout
import kotlin.math.abs

/**
 * Full-width snap-paging HorizontalScrollView for multi-page car launcher navigation:
 * - Page 0: Left Quick Apps & Shortcuts page (swipe right from Main Home)
 * - Page 1: Main 3-Column Home Page (default starting page)
 */
class LauncherPagerView @JvmOverloads constructor(
    context: Context,
    attrs: AttributeSet? = null,
    defStyleAttr: Int = 0
) : HorizontalScrollView(context, attrs, defStyleAttr) {

    var currentPage: Int = 1
        private set

    var onPageChangedListener: ((Int) -> Unit)? = null

    private var initialScrollApplied = false
    private var velocityTracker: VelocityTracker? = null
    private val touchSlop = ViewConfiguration.get(context).scaledTouchSlop
    private var downX = 0f
    private var downY = 0f

    init {
        isHorizontalScrollBarEnabled = false
        overScrollMode = OVER_SCROLL_NEVER
    }

    private fun pageCount(): Int {
        val track = getChildAt(0) as? LinearLayout ?: return 1
        return track.childCount.coerceAtLeast(1)
    }

    override fun onMeasure(widthMeasureSpec: Int, heightMeasureSpec: Int) {
        val pageWidth = MeasureSpec.getSize(widthMeasureSpec)
        val pageHeight = MeasureSpec.getSize(heightMeasureSpec)
        val track = getChildAt(0) as? LinearLayout
        if (track != null && pageWidth > 0 && pageHeight > 0) {
            for (i in 0 until track.childCount) {
                val child = track.getChildAt(i)
                val lp = child.layoutParams
                if (lp.width != pageWidth || lp.height != pageHeight) {
                    lp.width = pageWidth
                    lp.height = pageHeight
                    child.layoutParams = lp
                }
            }
        }
        super.onMeasure(widthMeasureSpec, heightMeasureSpec)
    }

    override fun onLayout(changed: Boolean, l: Int, t: Int, r: Int, b: Int) {
        super.onLayout(changed, l, t, r, b)
        val w = width
        if (w > 0 && (!initialScrollApplied || changed)) {
            initialScrollApplied = true
            scrollTo(currentPage * w, 0)
        }
    }

    override fun onInterceptTouchEvent(ev: MotionEvent): Boolean {
        when (ev.actionMasked) {
            MotionEvent.ACTION_DOWN -> {
                downX = ev.x
                downY = ev.y
                velocityTracker?.recycle()
                velocityTracker = VelocityTracker.obtain().apply { addMovement(ev) }
            }
            MotionEvent.ACTION_MOVE -> {
                velocityTracker?.addMovement(ev)
                val dx = abs(ev.x - downX)
                val dy = abs(ev.y - downY)
                if (dy > dx && dy > touchSlop) {
                    return false
                }
            }
        }
        return super.onInterceptTouchEvent(ev)
    }

    override fun onTouchEvent(ev: MotionEvent): Boolean {
        if (velocityTracker == null) {
            velocityTracker = VelocityTracker.obtain()
        }
        velocityTracker?.addMovement(ev)

        return when (ev.actionMasked) {
            MotionEvent.ACTION_UP, MotionEvent.ACTION_CANCEL -> {
                val w = width.coerceAtLeast(1)
                val count = pageCount()
                velocityTracker?.computeCurrentVelocity(1000)
                val vx = velocityTracker?.xVelocity ?: 0f
                velocityTracker?.recycle()
                velocityTracker = null

                val target = when {
                    vx > 450f -> (currentPage - 1).coerceAtLeast(0)
                    vx < -450f -> (currentPage + 1).coerceAtMost(count - 1)
                    else -> ((scrollX + w / 2) / w).coerceIn(0, count - 1)
                }
                snapToPage(target, smooth = true)
                true
            }
            else -> super.onTouchEvent(ev)
        }
    }

    override fun fling(velocityX: Int) {
        // Handled by exact page snapping on ACTION_UP
    }

    fun snapToPage(page: Int, smooth: Boolean = true) {
        val count = pageCount()
        val target = page.coerceIn(0, count - 1)
        val changed = target != currentPage
        currentPage = target
        val w = width
        if (w > 0) {
            val destX = target * w
            if (smooth) {
                smoothScrollTo(destX, 0)
            } else {
                scrollTo(destX, 0)
            }
        }
        if (changed) {
            onPageChangedListener?.invoke(target)
        }
    }
}
`;

  const audioVisualizerViewKt = `package ${cfg.packageId}

import android.Manifest
import android.content.Context
import android.content.pm.PackageManager
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.LinearGradient
import android.graphics.Paint
import android.graphics.RectF
import android.graphics.Shader
import android.media.AudioManager
import android.media.audiofx.Visualizer
import android.os.SystemClock
import android.util.AttributeSet
import android.view.View
import androidx.core.content.ContextCompat
import kotlin.math.abs
import kotlin.math.hypot
import kotlin.math.ln
import kotlin.math.pow
import kotlin.math.sin

/**
 * 16-bar reactive audio visualizer for the Media Card.
 * - Uses Android's Visualizer(0) FFT output mix for real-time audio reactivity
 *   (Finamp, Spotify, Poweramp, YouTube Music, etc.) when RECORD_AUDIO is granted.
 * - Seamlessly falls back to a smooth rhythmic multi-band animation when hardware
 *   MCU Bluetooth A2DP / FM NavRadio+ bypasses Android's AudioFlinger mixer or if
 *   RECORD_AUDIO is declined, and settles cleanly to a low idle baseline when paused.
 */
class AudioVisualizerView @JvmOverloads constructor(
    context: Context,
    attrs: AttributeSet? = null,
    defStyleAttr: Int = 0
) : View(context, attrs, defStyleAttr) {

    companion object {
        private const val BAR_COUNT = 16
        private const val IDLE_LEVEL = 0.12f
        private const val REAL_FFT_TIMEOUT_MS = 750L
    }

    private val barPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        style = Paint.Style.FILL
    }
    private val barRect = RectF()
    private val barLevels = FloatArray(BAR_COUNT) { IDLE_LEVEL }
    private val fftTargets = FloatArray(BAR_COUNT) { IDLE_LEVEL }
    private val audioManager = context.getSystemService(Context.AUDIO_SERVICE) as? AudioManager

    private var accentColor: Int = Color.parseColor("${palette.accent}")
    private var visualizer: Visualizer? = null
    private var hostResumed = false
    private var hasMediaState = false
    private var mediaStatePlaying = false
    private var animRunning = false
    @Volatile
    private var lastRealFftMs = 0L
    private var lastAudioPollMs = 0L
    private var cachedMusicActive = false

    private val frameRunnable = object : Runnable {
        override fun run() {
            if (!hostResumed) {
                animRunning = false
                return
            }
            val now = SystemClock.uptimeMillis()
            if (now - lastAudioPollMs > 500L) {
                lastAudioPollMs = now
                cachedMusicActive = try {
                    audioManager?.isMusicActive == true
                } catch (_: Throwable) {
                    false
                }
                if (isEffectivelyPlaying(now) && visualizer == null) {
                    attachVisualizerIfAllowed()
                }
            }

            val playing = isEffectivelyPlaying(now)
            val usingRealFft = playing && (now - lastRealFftMs < REAL_FFT_TIMEOUT_MS)
            val t = now / 1000.0
            val beat = 0.5 + 0.5 * sin(t * 6.0) * sin(t * 3.0)
            var maxDelta = 0f

            for (i in 0 until BAR_COUNT) {
                val target = when {
                    usingRealFft -> fftTargets[i].coerceIn(IDLE_LEVEL, 1f)
                    playing -> {
                        val norm = i.toDouble() / (BAR_COUNT - 1).toDouble()
                        val arch = 1.0 - abs(norm - 0.45) * 0.72
                        val w1 = 0.5 + 0.5 * sin(t * (4.1 + i * 0.52) + i * 0.9)
                        val w2 = 0.5 + 0.5 * sin(t * (7.4 - i * 0.37) + i * 1.7)
                        val w3 = 0.5 + 0.5 * sin(t * (11.5 + i * 0.81) + i * 2.4)
                        val energy = (w1 * 0.46 + w2 * 0.34 + w3 * 0.20) * (0.62 + beat * 0.52)
                        (energy * arch * 1.05).toFloat().coerceIn(0.16f, 1f)
                    }
                    else -> IDLE_LEVEL
                }
                val smoothing = if (target > barLevels[i]) 0.42f else 0.16f
                val next = barLevels[i] + (target - barLevels[i]) * smoothing
                maxDelta = maxOf(maxDelta, abs(target - next))
                barLevels[i] = next
            }

            barPaint.alpha = if (playing) 235 else 120
            invalidate()

            if (playing || maxDelta > 0.005f) {
                postOnAnimation(this)
            } else {
                animRunning = false
                releaseVisualizer()
            }
        }
    }

    private fun isEffectivelyPlaying(nowMs: Long = SystemClock.uptimeMillis()): Boolean {
        if (nowMs - lastRealFftMs < REAL_FFT_TIMEOUT_MS) return true
        return if (hasMediaState) mediaStatePlaying || cachedMusicActive else cachedMusicActive
    }

    fun setAccentColor(color: Int) {
        accentColor = color
        rebuildShader(height)
        invalidate()
    }

    fun setPlaying(playing: Boolean) {
        hasMediaState = true
        mediaStatePlaying = playing
        if (playing && hostResumed) {
            attachVisualizerIfAllowed()
            ensureAnimating()
        } else if (!playing) {
            releaseVisualizer()
            if (hostResumed) {
                ensureAnimating()
            }
        }
    }

    fun onPermissionGranted() {
        if (hostResumed && isEffectivelyPlaying()) {
            attachVisualizerIfAllowed()
            ensureAnimating()
        }
    }

    fun onHostResume() {
        hostResumed = true
        cachedMusicActive = try {
            audioManager?.isMusicActive == true
        } catch (_: Throwable) {
            false
        }
        if (isEffectivelyPlaying()) {
            attachVisualizerIfAllowed()
        }
        ensureAnimating()
    }

    fun onHostPause() {
        hostResumed = false
        removeCallbacks(frameRunnable)
        animRunning = false
        releaseVisualizer()
    }

    override fun onDetachedFromWindow() {
        onHostPause()
        super.onDetachedFromWindow()
    }

    override fun onSizeChanged(w: Int, h: Int, oldw: Int, oldh: Int) {
        super.onSizeChanged(w, h, oldw, oldh)
        rebuildShader(h)
    }

    private fun rebuildShader(viewHeight: Int) {
        if (viewHeight <= 0) return
        barPaint.shader = LinearGradient(
            0f,
            0f,
            0f,
            viewHeight.toFloat(),
            intArrayOf(accentColor, Color.parseColor("#EBFFFFFF"), Color.parseColor("#66FFFFFF")),
            floatArrayOf(0f, 0.35f, 1f),
            Shader.TileMode.CLAMP
        )
    }

    private fun ensureAnimating() {
        if (!animRunning && hostResumed) {
            animRunning = true
            postOnAnimation(frameRunnable)
        }
    }

    private fun hasAudioPermission(): Boolean {
        return ContextCompat.checkSelfPermission(
            context,
            Manifest.permission.RECORD_AUDIO
        ) == PackageManager.PERMISSION_GRANTED
    }

    private fun attachVisualizerIfAllowed() {
        if (visualizer != null || !hostResumed || !hasAudioPermission()) return
        try {
            val range = Visualizer.getCaptureSizeRange()
            val captureSize = range[0].coerceAtLeast(128).coerceAtMost(range[1])
            val v = Visualizer(0).apply {
                this.captureSize = captureSize
                setDataCaptureListener(
                    object : Visualizer.OnDataCaptureListener {
                        override fun onWaveFormDataCapture(
                            visualizer: Visualizer?,
                            waveform: ByteArray?,
                            samplingRate: Int
                        ) {
                        }

                        override fun onFftDataCapture(
                            visualizer: Visualizer?,
                            fft: ByteArray?,
                            samplingRate: Int
                        ) {
                            if (fft == null || fft.size < 4) return
                            processFftFrame(fft)
                        }
                    },
                    (Visualizer.getMaxCaptureRate() / 2).coerceAtLeast(10000),
                    false,
                    true
                )
                enabled = true
            }
            visualizer = v
        } catch (_: Throwable) {
            releaseVisualizer()
        }
    }

    private fun processFftFrame(fft: ByteArray) {
        val binCount = (fft.size / 2).coerceAtLeast(2)
        var maxEnergy = 0f
        for (b in 0 until BAR_COUNT) {
            val startFrac = (b.toDouble() / BAR_COUNT).pow(1.45)
            val endFrac = ((b + 1).toDouble() / BAR_COUNT).pow(1.45)
            val startBin = (1 + (startFrac * (binCount - 2)).toInt()).coerceIn(1, binCount - 1)
            val endBin = (1 + (endFrac * (binCount - 2)).toInt()).coerceIn(startBin, binCount - 1)
            var sum = 0.0
            var count = 0
            for (k in startBin..endBin) {
                val re = fft[2 * k].toDouble()
                val im = fft[2 * k + 1].toDouble()
                sum += hypot(re, im)
                count++
            }
            val avg = if (count > 0) sum / count else 0.0
            val level = (ln(1.0 + avg * 1.45) / ln(1.0 + 48.0)).toFloat().coerceIn(0f, 1f)
            if (level > maxEnergy) maxEnergy = level
            fftTargets[b] = level.coerceIn(IDLE_LEVEL, 1f)
        }
        if (maxEnergy > 0.045f) {
            lastRealFftMs = SystemClock.uptimeMillis()
        }
    }

    private fun releaseVisualizer() {
        val v = visualizer ?: return
        visualizer = null
        try {
            v.enabled = false
        } catch (_: Throwable) {
        }
        try {
            v.release()
        } catch (_: Throwable) {
        }
    }

    override fun onDraw(canvas: Canvas) {
        super.onDraw(canvas)
        val w = width.toFloat()
        val h = height.toFloat()
        if (w <= 0f || h <= 0f) return

        val density = resources.displayMetrics.density
        val gap = 5f * density
        val maxBarW = 11f * density
        val totalGap = gap * (BAR_COUNT - 1)
        val barW = ((w - totalGap) / BAR_COUNT).coerceIn(3f * density, maxBarW)
        val totalW = barW * BAR_COUNT + totalGap
        var x = (w - totalW) / 2f
        val radius = barW / 2f
        val minBarH = (4f * density).coerceAtMost(h * 0.2f)

        for (i in 0 until BAR_COUNT) {
            val barH = (h * barLevels[i]).coerceIn(minBarH, h)
            barRect.set(x, h - barH, x + barW, h)
            canvas.drawRoundRect(barRect, radius, radius, barPaint)
            x += barW + gap
        }
    }
}
`;

  const obd2ManagerKt = `package ${cfg.packageId}

import android.annotation.SuppressLint
import android.bluetooth.BluetoothAdapter
import android.bluetooth.BluetoothDevice
import android.bluetooth.BluetoothSocket
import java.io.InputStream
import java.io.OutputStream
import java.util.UUID
import java.util.concurrent.atomic.AtomicBoolean

data class Obd2Snapshot(
    val connected: Boolean = false,
    val connecting: Boolean = false,
    val deviceName: String = "",
    val statusText: String = "OBD · Tap to Connect",
    val rpm: Int? = null,
    val coolantC: Int? = null,
    val voltage: Float? = null,
    val loadPct: Int? = null,
    val intakeC: Int? = null,
    val throttlePct: Int? = null
)

/**
 * Direct Classic Bluetooth SPP (RFCOMM) OBD-II poller designed for Vgate vLinker
 * (vLinker FD / FD+ / MC+ / BM+ -Android) and ELM327 adapters on UIS8581A head units.
 */
class Obd2Manager(
    private val onUpdate: (Obd2Snapshot) -> Unit
) {
    companion object {
        private val SPP_UUID: UUID = UUID.fromString("00001101-0000-1000-8000-00805F9B34FB")
        private val VOLT_REGEX = Regex("(\\\\d+\\\\.\\\\d+)")
    }

    private val running = AtomicBoolean(false)
    @Volatile
    private var socket: BluetoothSocket? = null
    @Volatile
    private var workerThread: Thread? = null
    @Volatile
    private var activeAddress: String? = null

    fun isActive(): Boolean = running.get()

    @SuppressLint("MissingPermission")
    fun connect(address: String, displayName: String) {
        if (running.get() && activeAddress == address) return
        disconnect()
        running.set(true)
        activeAddress = address
        val shortName = displayName.ifBlank { "OBD-II" }
        onUpdate(
            Obd2Snapshot(
                connected = false,
                connecting = true,
                deviceName = shortName,
                statusText = "Connecting \$shortName..."
            )
        )

        val thread = Thread {
            try {
                @Suppress("DEPRECATION")
                val adapter = BluetoothAdapter.getDefaultAdapter()
                if (adapter == null || !adapter.isEnabled) {
                    emitDisconnected("Bluetooth is OFF")
                    return@Thread
                }
                try {
                    if (adapter.isDiscovering) adapter.cancelDiscovery()
                } catch (_: Throwable) {
                }

                val device = adapter.getRemoteDevice(address)
                val sock = openRfcommSocket(device)
                if (sock == null || !running.get()) {
                    emitDisconnected("Could not connect to \$shortName")
                    return@Thread
                }
                socket = sock
                val input = sock.inputStream
                val output = sock.outputStream

                // Standard ELM327 / Vgate vLinker initialization sequence
                sendCommand(output, input, "ATZ", 1800)
                Thread.sleep(350)
                sendCommand(output, input, "ATE0", 900)
                sendCommand(output, input, "ATL0", 900)
                sendCommand(output, input, "ATS0", 900)
                sendCommand(output, input, "ATH0", 900)
                sendCommand(output, input, "ATSP0", 1200)

                var snapshot = Obd2Snapshot(
                    connected = true,
                    connecting = false,
                    deviceName = shortName,
                    statusText = "\$shortName · Connected"
                )
                onUpdate(snapshot)

                var cycle = 0
                while (running.get() && sock.isConnected) {
                    val rpmResp = sendCommand(output, input, "010C", 1100)
                    val rpm = parseRpm(rpmResp) ?: snapshot.rpm

                    val loadResp = sendCommand(output, input, "0104", 1000)
                    val load = parsePercent(loadResp, "4104") ?: snapshot.loadPct

                    val throttleResp = sendCommand(output, input, "0111", 1000)
                    val throttle = parsePercent(throttleResp, "4111") ?: snapshot.throttlePct

                    var coolant = snapshot.coolantC
                    var intake = snapshot.intakeC
                    var volts = snapshot.voltage

                    // Poll slower-changing thermal & voltage PIDs every 3rd cycle for snappy RPM response
                    if (cycle % 3 == 0) {
                        val coolantResp = sendCommand(output, input, "0105", 1000)
                        coolant = parseTempC(coolantResp, "4105") ?: coolant

                        val intakeResp = sendCommand(output, input, "010F", 1000)
                        intake = parseTempC(intakeResp, "410F") ?: intake

                        val voltResp = sendCommand(output, input, "ATRV", 1000)
                        volts = parseVoltage(voltResp) ?: volts
                    }
                    cycle++

                    snapshot = snapshot.copy(
                        connected = true,
                        connecting = false,
                        rpm = rpm,
                        coolantC = coolant,
                        voltage = volts,
                        loadPct = load,
                        intakeC = intake,
                        throttlePct = throttle
                    )
                    onUpdate(snapshot)
                    Thread.sleep(160)
                }
            } catch (_: Throwable) {
                if (running.get()) {
                    emitDisconnected("OBD Disconnected · Tap to Retry")
                }
            } finally {
                closeSocketQuietly()
                running.set(false)
                activeAddress = null
            }
        }
        workerThread = thread
        thread.start()
    }

    fun disconnect() {
        running.set(false)
        activeAddress = null
        closeSocketQuietly()
        try {
            workerThread?.interrupt()
        } catch (_: Throwable) {
        }
        workerThread = null
        onUpdate(Obd2Snapshot())
    }

    private fun emitDisconnected(status: String) {
        running.set(false)
        activeAddress = null
        closeSocketQuietly()
        onUpdate(Obd2Snapshot(connected = false, connecting = false, statusText = status))
    }

    private fun closeSocketQuietly() {
        try {
            socket?.close()
        } catch (_: Throwable) {
        }
        socket = null
    }

    @SuppressLint("MissingPermission")
    private fun openRfcommSocket(device: BluetoothDevice): BluetoothSocket? {
        // 1. Standard secure SPP RFCOMM socket
        try {
            val s = device.createRfcommSocketToServiceRecord(SPP_UUID)
            s.connect()
            return s
        } catch (_: Throwable) {
        }
        // 2. Insecure SPP RFCOMM socket (helps on UIS8581A / Android 10-13 stacks)
        try {
            val s = device.createInsecureRfcommSocketToServiceRecord(SPP_UUID)
            s.connect()
            return s
        } catch (_: Throwable) {
        }
        // 3. Direct RFCOMM channel 1 reflection fallback
        try {
            val method = device.javaClass.getMethod("createRfcommSocket", Int::class.javaPrimitiveType)
            val s = method.invoke(device, 1) as BluetoothSocket
            s.connect()
            return s
        } catch (_: Throwable) {
        }
        return null
    }

    private fun sendCommand(
        output: OutputStream,
        input: InputStream,
        cmd: String,
        timeoutMs: Long
    ): String {
        if (!running.get()) return ""
        try {
            while (input.available() > 0) {
                input.read()
            }
            output.write(("\$cmd\\r").toByteArray(Charsets.US_ASCII))
            output.flush()
        } catch (_: Throwable) {
            return ""
        }

        val sb = StringBuilder()
        val deadline = System.currentTimeMillis() + timeoutMs
        while (running.get() && System.currentTimeMillis() < deadline) {
            try {
                if (input.available() > 0) {
                    val b = input.read()
                    if (b < 0) break
                    val ch = b.toChar()
                    if (ch == '>') break
                    sb.append(ch)
                } else {
                    Thread.sleep(15)
                }
            } catch (_: Throwable) {
                break
            }
        }
        return sb.toString()
    }

    private fun extractHexBytesAfter(raw: String, prefix: String, byteCount: Int): IntArray? {
        val cleaned = raw.uppercase().replace(Regex("[^0-9A-F]"), "")
        val idx = cleaned.indexOf(prefix)
        if (idx < 0) return null
        val start = idx + prefix.length
        if (cleaned.length < start + byteCount * 2) return null
        val out = IntArray(byteCount)
        for (i in 0 until byteCount) {
            val pair = cleaned.substring(start + i * 2, start + i * 2 + 2)
            out[i] = pair.toIntOrNull(16) ?: return null
        }
        return out
    }

    private fun parseRpm(raw: String): Int? {
        val bytes = extractHexBytesAfter(raw, "410C", 2) ?: return null
        return ((bytes[0] * 256) + bytes[1]) / 4
    }

    private fun parseTempC(raw: String, prefix: String): Int? {
        val bytes = extractHexBytesAfter(raw, prefix, 1) ?: return null
        return bytes[0] - 40
    }

    private fun parsePercent(raw: String, prefix: String): Int? {
        val bytes = extractHexBytesAfter(raw, prefix, 1) ?: return null
        return ((bytes[0] * 100) / 255).coerceIn(0, 100)
    }

    private fun parseVoltage(raw: String): Float? {
        val match = VOLT_REGEX.find(raw) ?: return null
        return match.groupValues[1].toFloatOrNull()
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
import android.bluetooth.BluetoothAdapter
import android.bluetooth.BluetoothDevice
import android.bluetooth.BluetoothProfile
import android.content.BroadcastReceiver
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.content.pm.PackageManager
import android.content.pm.ResolveInfo
import android.content.res.ColorStateList
import android.graphics.Color
import android.graphics.Rect
import android.graphics.drawable.GradientDrawable
import android.location.Location
import android.location.LocationListener
import android.location.LocationManager
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.provider.Settings
import android.view.KeyEvent
import android.view.MotionEvent
import android.view.View
import android.view.ViewConfiguration
import android.view.ViewGroup
import android.widget.Button
import android.widget.EditText
import android.widget.FrameLayout
import android.widget.ImageButton
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.ProgressBar
import android.widget.TextView
import android.widget.Toast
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
import kotlin.math.abs

data class DockSlotDefault(
    val index: Int,
    val packageName: String,
    val fallbackIconRes: Int,
    val isCoMaps: Boolean = false,
    val isDrawer: Boolean = false
)

data class ThemePreset(
    val id: String,
    val name: String,
    val background: String,
    val bgStart: String,
    val bgEnd: String,
    val dockBg: String,
    val cardBg: String,
    val surfaceAlt: String,
    val border: String,
    val accent: String,
    val accentSoft: String
)

/**
 * Custom 1280x720 Landscape Car Launcher matching your Stock ZA001 3-Column Glass Layout:
 * - Left Hero Card: Live GPS Speedometer + OpenStreetMap / 1-Tap Freeform CoMaps PiP
 * - Middle Column: Large Clock & Date Card + BT Connected / NavRadio+ Widget Card
 * - Right Hero Card: Bluetooth Media Player with Automatic Album Art Lookup & Circular Controls
 * - Bottom Dock: 7 Customizable Icon-Only Buttons (Launcher Options in App Drawer, pinnable to dock)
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
        private const val KEY_DOCK_ICON_PREFIX = "dock_slot_icon_"
        private const val KEY_OBD_DEVICE_ADDR = "obd_device_addr"
        private const val KEY_OBD_DEVICE_NAME = "obd_device_name"
        private const val KEY_USE_MPH = "launcher_use_mph"
        private const val KEY_SHOW_MAP = "launcher_show_map"
        private const val KEY_CAR_GRAPHIC = "launcher_car_graphic"
        private const val KEY_HOME_LAYOUT = "launcher_home_layout"
        private const val LAYOUT_CLASSIC = "classic"
        private const val LAYOUT_CENTER_SPEED = "center_speed"
        private const val KEY_THEME_ID = "launcher_theme_id"
        private const val KEY_GITHUB_REPO = "launcher_github_repo"
        private const val KEY_PENDING_UPDATE_VERSION = "launcher_pending_update_version"
        private const val KEY_AUDIO_PERM_ASKED = "launcher_audio_perm_asked"
        private const val KEY_NAV_LAUNCH_MODE = "launcher_nav_launch_mode"
        private const val NAV_MODE_IN_CARD = "in_card"
        private const val NAV_MODE_FULLSCREEN = "fullscreen"
        private const val NAV_MODE_WINDOW = "window"
        private const val WINDOWING_MODE_FREEFORM = 5
        private const val DRAWER_SENTINEL = "__APP_DRAWER__"
        private const val LAUNCHER_SETTINGS_SENTINEL = "__LAUNCHER_SETTINGS__"
        private const val BT_MUSIC_SENTINEL = "__BT_MUSIC__"
        private const val COMAPS_PRIMARY_PKG = "${cfg.comapsPackage}"
        private const val DEFAULT_THEME_ID = "${cfg.themeId}"
        private const val DEFAULT_CAR_GRAPHIC = "${cfg.carGraphic === 'fusion' ? 'fusion' : 'generic'}"
        private const val DEFAULT_HOME_LAYOUT = "${cfg.homeLayout === 'center-speed' ? 'center_speed' : 'classic'}"
        private const val USE_MPH = ${cfg.speedUnit === 'MPH' ? 'true' : 'false'}
        private const val DEFAULT_SHOW_MAP = ${cfg.leftCardMode === 'comaps-map' ? 'true' : 'false'}
        private const val FETCH_ALBUM_ART = ${cfg.enableAlbumArtLookup ? 'true' : 'false'}
    }

    private val defaultDockSlots = listOf(
${kotlinDockDefaults}
    )

    private val materialDockIcons = listOf(
${kotlinMaterialIconEntries}
    )

    private val themePresets = listOf(
${kotlinThemePresets}
    )

    private lateinit var appWidgetManager: AppWidgetManager
    private lateinit var appWidgetHost: AppWidgetHost
    private lateinit var rootWallpaper: FrameLayout
    private lateinit var workspacePager: LauncherPagerView
    private lateinit var dotPage0: View
    private lateinit var dotPage1: View
    private lateinit var txtLeftPageClock: TextView
    private lateinit var txtLeftPageSpeed: TextView
    private lateinit var btnObdConnect: TextView
    private lateinit var obdGaugeCards: List<LinearLayout>
    private lateinit var obdGaugeValues: List<TextView>
    private lateinit var obdGaugeUnits: List<TextView>
    private lateinit var obdGaugeStatuses: List<TextView>
    private lateinit var obdGaugeBars: List<ProgressBar>
    private lateinit var pageMainHomeColumns: LinearLayout
    private lateinit var colSpeed: LinearLayout
    private lateinit var colClockBt: LinearLayout
    private lateinit var colSpeedSpacer: View
    private lateinit var leftHeroCardView: FrameLayout
    private lateinit var clockCard: LinearLayout
    private lateinit var middleStatusCard: FrameLayout
    private lateinit var rightMusicCard: LinearLayout
    private lateinit var bottomDockBar: LinearLayout
    private lateinit var widgetContainer: FrameLayout
    private lateinit var imgCarRoad: ImageView
    private lateinit var mapView: MapView
    private lateinit var btnBackToCarView: LinearLayout
    private lateinit var btnOpenCoMapsFull: LinearLayout
    private lateinit var txtSpeed: TextView
    private lateinit var txtSpeedUnit: TextView
    private lateinit var txtClock: TextView
    private lateinit var txtClockAmPm: TextView
    private lateinit var txtDate: TextView
    private lateinit var txtWeekday: TextView
    private var imgBtStatusIcon: ImageView? = null
    private var txtBtStatusTitle: TextView? = null
    private lateinit var txtMediaSourceBadge: TextView
    private lateinit var imgMediaSourceIcon: ImageView
    private lateinit var txtTrackTitle: TextView
    private lateinit var txtTrackArtist: TextView
    private lateinit var mediaVisualizer: AudioVisualizerView
    private lateinit var btnMediaPlayPause: ImageButton
    private lateinit var appDrawerOverlay: LinearLayout
    private lateinit var appDrawerRecycler: RecyclerView
    private lateinit var launcherSettingsOverlay: LinearLayout
    private lateinit var settingsLeftCard: LinearLayout
    private lateinit var settingsRightCard: LinearLayout
    private lateinit var btnUnitKmh: TextView
    private lateinit var btnUnitMph: TextView
    private lateinit var btnLayoutClassic: TextView
    private lateinit var btnLayoutCenterSpeed: TextView
    private lateinit var btnLeftCarSpeed: TextView
    private lateinit var btnLeftComaps: TextView
    private lateinit var btnCarGeneric: TextView
    private lateinit var btnCarFusion: TextView
    private lateinit var themeButtons: List<LinearLayout>
    private lateinit var themeDots: List<View>
    private lateinit var themeLabels: List<TextView>
    private lateinit var txtLeftCardHint: TextView
    private lateinit var btnPipSetup: TextView
    private lateinit var txtSettingsVersion: TextView
    private lateinit var txtSettingsRepo: TextView
    private lateinit var materialIconPickerOverlay: LinearLayout
    private lateinit var txtIconPickerTitle: TextView
    private lateinit var iconPickerRecycler: RecyclerView
    private lateinit var iconSlotTabs: List<LinearLayout>
    private lateinit var iconSlotImgs: List<ImageView>
    private lateinit var iconSlotNums: List<TextView>
    private lateinit var dockButtons: List<ImageButton>

    private var carMarker: Marker? = null
    private var lastLocation: Location? = null
    private var locationManager: LocationManager? = null
    private val uiScope = CoroutineScope(Dispatchers.Main + Job())
    private var lastArtKey = ""
    private var useMph = USE_MPH
    private var showMapCard = DEFAULT_SHOW_MAP
    private var navLaunchMode = NAV_MODE_IN_CARD
    private var carGraphic = DEFAULT_CAR_GRAPHIC
    private var homeLayout = DEFAULT_HOME_LAYOUT
    private var currentThemeId = DEFAULT_THEME_ID
    private var selectedIconPickerSlot = 0
    private var isCoMapsPipActive = false
    private var btAclConnectedCount = 0
    private var obd2Manager: Obd2Manager? = null
    private var lastObdSnapshot = Obd2Snapshot()
    private var showingRadioSource = false

    private val clockReceiver = object : BroadcastReceiver() {
        override fun onReceive(context: Context?, intent: Intent?) {
            updateClockAndDate()
        }
    }

    private val btReceiver = object : BroadcastReceiver() {
        override fun onReceive(context: Context?, intent: Intent?) {
            when (intent?.action) {
                BluetoothDevice.ACTION_ACL_CONNECTED -> btAclConnectedCount++
                BluetoothDevice.ACTION_ACL_DISCONNECTED -> {
                    btAclConnectedCount = (btAclConnectedCount - 1).coerceAtLeast(0)
                }
                BluetoothAdapter.ACTION_STATE_CHANGED -> {
                    val state = intent.getIntExtra(BluetoothAdapter.EXTRA_STATE, BluetoothAdapter.STATE_OFF)
                    if (state != BluetoothAdapter.STATE_ON) {
                        btAclConnectedCount = 0
                    }
                }
            }
            refreshBluetoothStatus()
        }
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        Configuration.getInstance().userAgentValue = packageName
        setContentView(R.layout.activity_main)

        appWidgetManager = AppWidgetManager.getInstance(this)
        appWidgetHost = AppWidgetHost(this, APPWIDGET_HOST_ID)

        rootWallpaper = findViewById(R.id.rootWallpaper)
        workspacePager = findViewById(R.id.workspacePager)
        dotPage0 = findViewById(R.id.dotPage0)
        dotPage1 = findViewById(R.id.dotPage1)
        txtLeftPageClock = findViewById(R.id.txtLeftPageClock)
        txtLeftPageSpeed = findViewById(R.id.txtLeftPageSpeed)
        btnObdConnect = findViewById(R.id.btnObdConnect)
        obdGaugeCards = listOf(
            findViewById(R.id.obdCard0),
            findViewById(R.id.obdCard1),
            findViewById(R.id.obdCard2),
            findViewById(R.id.obdCard3),
            findViewById(R.id.obdCard4),
            findViewById(R.id.obdCard5)
        )
        obdGaugeValues = listOf(
            findViewById(R.id.obdVal0),
            findViewById(R.id.obdVal1),
            findViewById(R.id.obdVal2),
            findViewById(R.id.obdVal3),
            findViewById(R.id.obdVal4),
            findViewById(R.id.obdVal5)
        )
        obdGaugeUnits = listOf(
            findViewById(R.id.obdUnit0),
            findViewById(R.id.obdUnit1),
            findViewById(R.id.obdUnit2),
            findViewById(R.id.obdUnit3),
            findViewById(R.id.obdUnit4),
            findViewById(R.id.obdUnit5)
        )
        obdGaugeStatuses = listOf(
            findViewById(R.id.obdStatus0),
            findViewById(R.id.obdStatus1),
            findViewById(R.id.obdStatus2),
            findViewById(R.id.obdStatus3),
            findViewById(R.id.obdStatus4),
            findViewById(R.id.obdStatus5)
        )
        obdGaugeBars = listOf(
            findViewById(R.id.obdBar0),
            findViewById(R.id.obdBar1),
            findViewById(R.id.obdBar2),
            findViewById(R.id.obdBar3),
            findViewById(R.id.obdBar4),
            findViewById(R.id.obdBar5)
        )
        pageMainHomeColumns = findViewById(R.id.pageMainHomeColumns)
        colSpeed = findViewById(R.id.colSpeed)
        colClockBt = findViewById(R.id.colClockBt)
        colSpeedSpacer = findViewById(R.id.colSpeedSpacer)
        leftHeroCardView = findViewById(R.id.leftHeroCard)
        clockCard = findViewById(R.id.clockCard)
        middleStatusCard = findViewById(R.id.middleStatusCard)
        rightMusicCard = findViewById(R.id.rightMusicCard)
        bottomDockBar = findViewById(R.id.bottomDockBar)
        widgetContainer = findViewById(R.id.widgetHostContainer)
        imgCarRoad = findViewById(R.id.imgCarRoad)
        mapView = findViewById(R.id.osmMapView)
        btnBackToCarView = findViewById(R.id.btnBackToCarView)
        btnOpenCoMapsFull = findViewById(R.id.btnOpenCoMapsFull)
        txtSpeed = findViewById(R.id.txtGpsSpeed)
        txtSpeedUnit = findViewById(R.id.txtGpsUnit)
        txtClock = findViewById(R.id.txtClockTime)
        txtClockAmPm = findViewById(R.id.txtClockAmPm)
        txtDate = findViewById(R.id.txtClockDate)
        txtWeekday = findViewById(R.id.txtClockWeekday)
        imgBtStatusIcon = findViewById(R.id.imgBtStatusIcon)
        txtBtStatusTitle = findViewById(R.id.txtBtStatusTitle)
        txtMediaSourceBadge = findViewById(R.id.txtMediaSourceBadge)
        imgMediaSourceIcon = findViewById(R.id.imgMediaSourceIcon)
        txtTrackTitle = findViewById(R.id.txtTrackTitle)
        txtTrackArtist = findViewById(R.id.txtTrackArtist)
        mediaVisualizer = findViewById(R.id.mediaVisualizer)
        btnMediaPlayPause = findViewById(R.id.btnMediaPlayPause)
        appDrawerOverlay = findViewById(R.id.appDrawerOverlay)
        appDrawerRecycler = findViewById(R.id.appDrawerRecycler)
        launcherSettingsOverlay = findViewById(R.id.launcherSettingsOverlay)
        settingsLeftCard = findViewById(R.id.settingsLeftCard)
        settingsRightCard = findViewById(R.id.settingsRightCard)
        btnUnitKmh = findViewById(R.id.btnUnitKmh)
        btnUnitMph = findViewById(R.id.btnUnitMph)
        btnLayoutClassic = findViewById(R.id.btnLayoutClassic)
        btnLayoutCenterSpeed = findViewById(R.id.btnLayoutCenterSpeed)
        btnLeftCarSpeed = findViewById(R.id.btnLeftCarSpeed)
        btnLeftComaps = findViewById(R.id.btnLeftComaps)
        btnCarGeneric = findViewById(R.id.btnCarGeneric)
        btnCarFusion = findViewById(R.id.btnCarFusion)
        themeButtons = listOf(
            findViewById(R.id.btnTheme0),
            findViewById(R.id.btnTheme1),
            findViewById(R.id.btnTheme2),
            findViewById(R.id.btnTheme3)
        )
        themeDots = listOf(
            findViewById(R.id.dotTheme0),
            findViewById(R.id.dotTheme1),
            findViewById(R.id.dotTheme2),
            findViewById(R.id.dotTheme3)
        )
        themeLabels = listOf(
            findViewById(R.id.txtTheme0),
            findViewById(R.id.txtTheme1),
            findViewById(R.id.txtTheme2),
            findViewById(R.id.txtTheme3)
        )
        txtLeftCardHint = findViewById(R.id.txtLeftCardHint)
        btnPipSetup = findViewById(R.id.btnPipSetup)
        txtSettingsVersion = findViewById(R.id.txtSettingsVersion)
        txtSettingsRepo = findViewById(R.id.txtSettingsRepo)
        materialIconPickerOverlay = findViewById(R.id.materialIconPickerOverlay)
        txtIconPickerTitle = findViewById(R.id.txtIconPickerTitle)
        iconPickerRecycler = findViewById(R.id.iconPickerRecycler)
        iconSlotTabs = listOf(
            findViewById(R.id.iconSlotTab0),
            findViewById(R.id.iconSlotTab1),
            findViewById(R.id.iconSlotTab2),
            findViewById(R.id.iconSlotTab3),
            findViewById(R.id.iconSlotTab4),
            findViewById(R.id.iconSlotTab5),
            findViewById(R.id.iconSlotTab6)
        )
        iconSlotImgs = listOf(
            findViewById(R.id.iconSlotImg0),
            findViewById(R.id.iconSlotImg1),
            findViewById(R.id.iconSlotImg2),
            findViewById(R.id.iconSlotImg3),
            findViewById(R.id.iconSlotImg4),
            findViewById(R.id.iconSlotImg5),
            findViewById(R.id.iconSlotImg6)
        )
        iconSlotNums = listOf(
            findViewById(R.id.iconSlotNum0),
            findViewById(R.id.iconSlotNum1),
            findViewById(R.id.iconSlotNum2),
            findViewById(R.id.iconSlotNum3),
            findViewById(R.id.iconSlotNum4),
            findViewById(R.id.iconSlotNum5),
            findViewById(R.id.iconSlotNum6)
        )

        dockButtons = listOf(
            findViewById(R.id.dockSlot0),
            findViewById(R.id.dockSlot1),
            findViewById(R.id.dockSlot2),
            findViewById(R.id.dockSlot3),
            findViewById(R.id.dockSlot4),
            findViewById(R.id.dockSlot5),
            findViewById(R.id.dockSlot6)
        )

        val prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        useMph = prefs.getBoolean(KEY_USE_MPH, USE_MPH)
        showMapCard = prefs.getBoolean(KEY_SHOW_MAP, DEFAULT_SHOW_MAP)
        navLaunchMode = prefs.getString(KEY_NAV_LAUNCH_MODE, NAV_MODE_IN_CARD) ?: NAV_MODE_IN_CARD
        carGraphic = prefs.getString(KEY_CAR_GRAPHIC, DEFAULT_CAR_GRAPHIC) ?: DEFAULT_CAR_GRAPHIC
        homeLayout = prefs.getString(KEY_HOME_LAYOUT, DEFAULT_HOME_LAYOUT) ?: DEFAULT_HOME_LAYOUT
        currentThemeId = prefs.getString(KEY_THEME_ID, DEFAULT_THEME_ID) ?: DEFAULT_THEME_ID
        txtSpeedUnit.text = if (useMph) "mph" else "km/h"
        txtLeftPageSpeed.text = "0 \${if (useMph) "mph" else "km/h"}"
        applyCarGraphic()
        applyHomeLayout()
        syncLeftCardVisibility()
        if (prefs.contains(KEY_THEME_ID)) {
            applyColorTheme(currentThemeId)
        }
        updateClockAndDate()
        setupLeftCard()
        setupWidgetHost()
        setupMediaControls()
        setupLeftPage()
        setupCustomizableDock()
        setupAppDrawer()
        setupLauncherSettingsOverlay()
        setupMaterialIconPickerOverlay()
        requestGpsIfNeeded()
        refreshBluetoothStatus()
        cleanupStaleUpdateApks()
    }

    private fun cleanupStaleUpdateApks() {
        val prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val pendingVer = prefs.getString(KEY_PENDING_UPDATE_VERSION, null)
        val cleared = LauncherUpdater.cleanupDownloadedApks(
            applicationContext,
            getInstalledVersionName(),
            pendingVer
        )
        if (cleared && pendingVer != null) {
            prefs.edit().remove(KEY_PENDING_UPDATE_VERSION).apply()
        }
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        isCoMapsPipActive = false
        if (workspacePager.currentPage != 1) {
            workspacePager.snapToPage(1, smooth = true)
        }
    }

    override fun onStart() {
        super.onStart()
        appWidgetHost.startListening()
        registerReceiver(clockReceiver, IntentFilter(Intent.ACTION_TIME_TICK))
        val btFilter = IntentFilter().apply {
            addAction(BluetoothAdapter.ACTION_STATE_CHANGED)
            addAction(BluetoothAdapter.ACTION_CONNECTION_STATE_CHANGED)
            addAction(BluetoothDevice.ACTION_ACL_CONNECTED)
            addAction(BluetoothDevice.ACTION_ACL_DISCONNECTED)
            addAction("android.bluetooth.a2dp.profile.action.CONNECTION_STATE_CHANGED")
            addAction("android.bluetooth.a2dp-sink.profile.action.CONNECTION_STATE_CHANGED")
            addAction("android.bluetooth.headset.profile.action.CONNECTION_STATE_CHANGED")
            addAction("android.bluetooth.headsetclient.profile.action.CONNECTION_STATE_CHANGED")
        }
        try {
            registerReceiver(btReceiver, btFilter)
        } catch (_: Exception) {
        }
        updateClockAndDate()
        refreshBluetoothStatus()
    }

    override fun onStop() {
        super.onStop()
        appWidgetHost.stopListening()
        try { unregisterReceiver(clockReceiver) } catch (_: Exception) {}
        try { unregisterReceiver(btReceiver) } catch (_: Exception) {}
    }

    override fun onResume() {
        super.onResume()
        mapView.onResume()
        mediaVisualizer.onHostResume()
        refreshBluetoothStatus()
        refreshPipHintUi()
    }

    override fun onPause() {
        super.onPause()
        mediaVisualizer.onHostPause()
        mapView.onPause()
    }

    override fun onDestroy() {
        mediaVisualizer.onHostPause()
        obd2Manager?.disconnect()
        super.onDestroy()
    }

    private fun refreshBluetoothStatus() {
        val mediaState = MediaMonitorService.currentState
        val btMediaActive = !mediaState.isRadio && (
            mediaState.isPlaying ||
                mediaState.sourcePackage.contains("bluetooth", ignoreCase = true) ||
                mediaState.sourcePackage.contains(".bt", ignoreCase = true)
            )

        var connected = btMediaActive || btAclConnectedCount > 0
        if (!connected) {
            try {
                @Suppress("DEPRECATION")
                val adapter = BluetoothAdapter.getDefaultAdapter()
                if (adapter != null && adapter.isEnabled) {
                    val profiles = intArrayOf(
                        BluetoothProfile.HEADSET,
                        BluetoothProfile.A2DP,
                        11, // A2DP_SINK (automotive head units)
                        12, // AVRCP_CONTROLLER
                        16  // HEADSET_CLIENT (HFP hands-free)
                    )
                    for (profile in profiles) {
                        val state = try {
                            adapter.getProfileConnectionState(profile)
                        } catch (_: Throwable) {
                            BluetoothProfile.STATE_DISCONNECTED
                        }
                        if (state == BluetoothProfile.STATE_CONNECTED) {
                            connected = true
                            break
                        }
                    }
                }
            } catch (_: SecurityException) {
            } catch (_: Throwable) {
            }
        }

        imgBtStatusIcon?.setImageResource(
            if (connected) R.drawable.ic_bt_connected else R.drawable.ic_bt_disconnected
        )
        txtBtStatusTitle?.text = if (connected) "BT Connected" else "BT Disconnected"
    }

    private fun updateClockAndDate() {
        val now = Date()
        val timeStr = SimpleDateFormat("hh:mm", Locale.getDefault()).format(now)
        val ampmStr = SimpleDateFormat("a", Locale.getDefault()).format(now).uppercase()
        txtClock.text = timeStr
        txtClockAmPm.text = ampmStr
        txtLeftPageClock.text = "\$timeStr \$ampmStr"
        txtDate.text = SimpleDateFormat("d MMMM yyyy", Locale.getDefault()).format(now)
        txtWeekday.text = SimpleDateFormat("EEEE", Locale.getDefault()).format(now)
    }

    private fun syncLeftCardVisibility() {
        val mapVis = if (showMapCard) View.VISIBLE else View.GONE
        mapView.visibility = mapVis
        btnBackToCarView.visibility = mapVis
        btnOpenCoMapsFull.visibility = mapVis
        txtLeftCardHint.visibility = if (showMapCard) View.GONE else View.VISIBLE
    }

    private fun showInCardMap() {
        isCoMapsPipActive = false
        showMapCard = true
        getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
            .edit()
            .putBoolean(KEY_SHOW_MAP, true)
            .apply()
        syncLeftCardVisibility()
        syncSettingsOverlayUi()
    }

    private fun returnToCarAndSpeedView(bringHomeToFront: Boolean = true) {
        val wasFloating = isCoMapsPipActive
        isCoMapsPipActive = false
        showMapCard = false
        getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
            .edit()
            .putBoolean(KEY_SHOW_MAP, false)
            .apply()
        syncLeftCardVisibility()
        syncSettingsOverlayUi()

        if (bringHomeToFront && wasFloating) {
            // Bring the launcher home task back over a floating CoMaps window while keeping CoMaps running
            try {
                val homeIntent = Intent(Intent.ACTION_MAIN).apply {
                    addCategory(Intent.CATEGORY_HOME)
                    setPackage(packageName)
                    addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_REORDER_TO_FRONT)
                }
                startActivity(homeIntent)
            } catch (_: Exception) {
                try {
                    val selfIntent = Intent(this, MainActivity::class.java).apply {
                        addFlags(Intent.FLAG_ACTIVITY_REORDER_TO_FRONT or Intent.FLAG_ACTIVITY_SINGLE_TOP)
                    }
                    startActivity(selfIntent)
                } catch (_: Exception) {
                }
            }
        }
    }

    private fun toggleCoMapsPipFromDock() {
        if (workspacePager.currentPage != 1) {
            workspacePager.snapToPage(1, smooth = true)
        }
        when (navLaunchMode) {
            NAV_MODE_IN_CARD -> {
                if (showMapCard || isCoMapsPipActive) {
                    returnToCarAndSpeedView(bringHomeToFront = true)
                } else {
                    showInCardMap()
                }
            }
            NAV_MODE_FULLSCREEN -> {
                launchCoMaps(freeformCardBounds = false)
            }
            NAV_MODE_WINDOW -> {
                if (isCoMapsPipActive || showMapCard) {
                    returnToCarAndSpeedView(bringHomeToFront = true)
                } else {
                    launchCoMaps(freeformCardBounds = true)
                }
            }
            else -> {
                if (showMapCard) returnToCarAndSpeedView(bringHomeToFront = false) else showInCardMap()
            }
        }
    }

    private fun setupLeftCard() {
        mapView.setTileSource(TileSourceFactory.MAPNIK)
        mapView.setMultiTouchControls(true)
        mapView.controller.setZoom(15.5)
        mapView.controller.setCenter(GeoPoint(37.7749, -122.4194))

        // Corner button shown ONLY on the map view to return directly to the clean Car & Speed card
        btnBackToCarView.setOnClickListener {
            returnToCarAndSpeedView(bringHomeToFront = true)
        }

        // Bottom pill shown ONLY on the map view to open full-screen CoMaps turn-by-turn navigation
        btnOpenCoMapsFull.setOnClickListener {
            launchCoMaps(freeformCardBounds = false)
        }

        // Tap left card according to Nav Mode (long-press always opens CoMaps full screen)
        val leftCard = findViewById<FrameLayout>(R.id.leftHeroCard)
        leftCard.setOnClickListener {
            when (navLaunchMode) {
                NAV_MODE_IN_CARD -> {
                    if (!showMapCard) showInCardMap()
                }
                NAV_MODE_WINDOW -> launchCoMaps(freeformCardBounds = true)
                else -> launchCoMaps(freeformCardBounds = false)
            }
        }
        leftCard.setOnLongClickListener {
            launchCoMaps(freeformCardBounds = false)
            true
        }
    }

    private fun setupLeftPage() {
        obd2Manager = Obd2Manager { snapshot ->
            lastObdSnapshot = snapshot
            runOnUiThread {
                renderObdGauges(snapshot)
            }
        }

        workspacePager.onPageChangedListener = { page ->
            updatePageIndicatorDots(page)
            if (page == 0) {
                autoConnectSavedObdIfNeeded()
            }
        }
        updatePageIndicatorDots(workspacePager.currentPage)

        dotPage0.setOnClickListener { workspacePager.snapToPage(0, smooth = true) }
        dotPage1.setOnClickListener { workspacePager.snapToPage(1, smooth = true) }
        findViewById<View>(R.id.btnGoToMainPage).setOnClickListener {
            workspacePager.snapToPage(1, smooth = true)
        }

        btnObdConnect.setOnClickListener {
            showObdAdapterPickerDialog()
        }

        obdGaugeCards.forEach { card ->
            card.setOnClickListener {
                if (!lastObdSnapshot.connected && !lastObdSnapshot.connecting) {
                    showObdAdapterPickerDialog()
                }
            }
        }

        renderObdGauges(lastObdSnapshot)
    }

    private fun autoConnectSavedObdIfNeeded() {
        val mgr = obd2Manager ?: return
        if (mgr.isActive()) return
        val prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val savedAddr = prefs.getString(KEY_OBD_DEVICE_ADDR, "")?.trim().orEmpty()
        val savedName = prefs.getString(KEY_OBD_DEVICE_NAME, "vLinker")?.trim().orEmpty()
        if (savedAddr.isNotEmpty()) {
            mgr.connect(savedAddr, savedName)
        }
    }

    @SuppressLint("MissingPermission")
    private fun showObdAdapterPickerDialog() {
        val prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val pairedList = mutableListOf<Pair<String, String>>()
        try {
            @Suppress("DEPRECATION")
            val adapter = BluetoothAdapter.getDefaultAdapter()
            if (adapter != null && adapter.isEnabled) {
                val bonded = adapter.bondedDevices.orEmpty().sortedByDescending { dev ->
                    val n = (dev.name ?: "").lowercase()
                    when {
                        n.contains("vlinker") -> 3
                        n.contains("obd") || n.contains("elm") -> 2
                        n.contains("veepeak") || n.contains("carista") -> 1
                        else -> 0
                    }
                }
                for (dev in bonded) {
                    val label = (dev.name ?: "Bluetooth Device").trim()
                    pairedList.add(label to dev.address)
                }
            }
        } catch (_: Throwable) {
        }

        if (pairedList.isEmpty()) {
            AlertDialog.Builder(this)
                .setTitle("Pair Vgate vLinker / OBD-II")
                .setMessage(
                    "No paired Bluetooth adapters found yet.\\n\\n" +
                        "1. Plug in your Vgate vLinker and turn ignition ON.\\n" +
                        "2. Tap Open Bluetooth Settings below and pair 'vLinker ...-Android' (PIN 1234).\\n" +
                        "3. Come back and tap the OBD button to connect."
                )
                .setPositiveButton("Open Bluetooth Settings") { _, _ ->
                    try {
                        startActivity(Intent(Settings.ACTION_BLUETOOTH_SETTINGS))
                    } catch (_: Exception) {
                    }
                }
                .setNegativeButton("Close", null)
                .show()
            return
        }

        val labels = pairedList.map { "\${it.first}  (\${it.second})" }.toTypedArray()
        val builder = AlertDialog.Builder(this)
            .setTitle("Select OBD-II Bluetooth Adapter")
            .setItems(labels) { _, which ->
                val (name, addr) = pairedList[which]
                prefs.edit()
                    .putString(KEY_OBD_DEVICE_ADDR, addr)
                    .putString(KEY_OBD_DEVICE_NAME, name)
                    .apply()
                obd2Manager?.connect(addr, name)
            }
            .setNeutralButton("Pair New (BT Settings)") { _, _ ->
                try {
                    startActivity(Intent(Settings.ACTION_BLUETOOTH_SETTINGS))
                } catch (_: Exception) {
                }
            }
            .setNegativeButton("Close", null)

        if (lastObdSnapshot.connected || lastObdSnapshot.connecting) {
            builder.setPositiveButton("Disconnect") { _, _ ->
                obd2Manager?.disconnect()
            }
        }
        builder.show()
    }

    private fun renderObdGauges(snap: Obd2Snapshot) {
        btnObdConnect.text = snap.statusText
        val density = resources.displayMetrics.density
        btnObdConnect.background = GradientDrawable().apply {
            shape = GradientDrawable.RECTANGLE
            cornerRadius = 10f * density
            when {
                snap.connected -> {
                    setColor(Color.parseColor("#3334D399"))
                    setStroke((1f * density).toInt(), Color.parseColor("#886EE7B7"))
                }
                snap.connecting -> {
                    setColor(Color.parseColor("#3338BDF8"))
                    setStroke((1f * density).toInt(), Color.parseColor("#887DD3FC"))
                }
                else -> {
                    setColor(Color.parseColor("#24FFFFFF"))
                    setStroke((1f * density).toInt(), Color.parseColor("#44FFFFFF"))
                }
            }
        }

        val tempUnit = if (useMph) "°F" else "°C"
        val formatTemp = { c: Int ->
            if (useMph) ((c * 9) / 5 + 32) else c
        }

        // 0: Engine RPM
        val rpm = snap.rpm
        obdGaugeValues[0].text = if (rpm != null) String.format(Locale.US, "%,d", rpm) else "--"
        obdGaugeUnits[0].text = "RPM"
        obdGaugeStatuses[0].text = when {
            !snap.connected -> "Waiting for adapter"
            rpm == null -> "Reading..."
            rpm > 5500 -> "High RPM"
            rpm < 1000 -> "Idle"
            else -> "Cruising"
        }
        obdGaugeBars[0].progress = if (rpm != null) ((rpm * 100) / 7000).coerceIn(0, 100) else 0
        obdGaugeBars[0].progressTintList = ColorStateList.valueOf(
            Color.parseColor(if (rpm != null && rpm > 5500) "#FB7185" else "#38BDF8")
        )

        // 1: Coolant Temp
        val coolantC = snap.coolantC
        obdGaugeValues[1].text = if (coolantC != null) formatTemp(coolantC).toString() else "--"
        obdGaugeUnits[1].text = tempUnit
        obdGaugeStatuses[1].text = when {
            !snap.connected -> "Waiting for adapter"
            coolantC == null -> "Reading..."
            coolantC >= 105 -> "Running Hot"
            coolantC < 65 -> "Warming Up"
            else -> "Normal Temp"
        }
        obdGaugeBars[1].progress = if (coolantC != null) (((coolantC - 40) * 100) / 80).coerceIn(5, 100) else 0
        obdGaugeBars[1].progressTintList = ColorStateList.valueOf(
            Color.parseColor(
                when {
                    coolantC != null && coolantC >= 105 -> "#FB7185"
                    coolantC != null && coolantC < 65 -> "#60A5FA"
                    else -> "#34D399"
                }
            )
        )

        // 2: Battery Voltage
        val volts = snap.voltage
        obdGaugeValues[2].text = if (volts != null) String.format(Locale.US, "%.1f", volts) else "--"
        obdGaugeUnits[2].text = "V"
        obdGaugeStatuses[2].text = when {
            !snap.connected -> "Waiting for adapter"
            volts == null -> "Reading..."
            volts < 12.2f -> "Low Voltage"
            volts > 15.0f -> "High Voltage"
            else -> "Charging OK"
        }
        obdGaugeBars[2].progress = if (volts != null) (((volts - 11.0f) / 4.5f) * 100f).toInt().coerceIn(5, 100) else 0
        obdGaugeBars[2].progressTintList = ColorStateList.valueOf(
            Color.parseColor(if (volts != null && volts < 12.2f) "#FBBF24" else "#38BDF8")
        )

        // 3: Engine Load
        val load = snap.loadPct
        obdGaugeValues[3].text = load?.toString() ?: "--"
        obdGaugeUnits[3].text = "%"
        obdGaugeStatuses[3].text = when {
            !snap.connected -> "Waiting for adapter"
            load == null -> "Reading..."
            load > 75 -> "Heavy Load"
            else -> "Calculated Load"
        }
        obdGaugeBars[3].progress = load?.coerceIn(0, 100) ?: 0
        obdGaugeBars[3].progressTintList = ColorStateList.valueOf(Color.parseColor("#38BDF8"))

        // 4: Intake Air Temp
        val intakeC = snap.intakeC
        obdGaugeValues[4].text = if (intakeC != null) formatTemp(intakeC).toString() else "--"
        obdGaugeUnits[4].text = tempUnit
        obdGaugeStatuses[4].text = when {
            !snap.connected -> "Waiting for adapter"
            intakeC == null -> "Reading..."
            else -> "Manifold IAT"
        }
        obdGaugeBars[4].progress = if (intakeC != null) (((intakeC + 10) * 100) / 80).coerceIn(5, 100) else 0
        obdGaugeBars[4].progressTintList = ColorStateList.valueOf(Color.parseColor("#60A5FA"))

        // 5: Throttle Position
        val throttle = snap.throttlePct
        obdGaugeValues[5].text = throttle?.toString() ?: "--"
        obdGaugeUnits[5].text = "%"
        obdGaugeStatuses[5].text = when {
            !snap.connected -> "Waiting for adapter"
            throttle == null -> "Reading..."
            else -> "Throttle Position"
        }
        obdGaugeBars[5].progress = throttle?.coerceIn(0, 100) ?: 0
        obdGaugeBars[5].progressTintList = ColorStateList.valueOf(Color.parseColor("#A78BFA"))
    }

    private fun updatePageIndicatorDots(activePage: Int) {
        val density = resources.displayMetrics.density
        val dots = listOf(dotPage0, dotPage1)
        dots.forEachIndexed { idx, dot ->
            val isActive = idx == activePage
            val lp = dot.layoutParams
            lp.width = ((if (isActive) 20f else 7f) * density).toInt()
            lp.height = (7f * density).toInt()
            dot.layoutParams = lp
            dot.background = GradientDrawable().apply {
                shape = GradientDrawable.RECTANGLE
                cornerRadius = 4f * density
                setColor(Color.parseColor(if (isActive) "#FFFFFFFF" else "#66FFFFFF"))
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
        syncSettingsOverlayUi()
        materialIconPickerOverlay.visibility = View.GONE
        appDrawerOverlay.visibility = View.GONE
        launcherSettingsOverlay.visibility = View.VISIBLE
    }

    private fun setupLauncherSettingsOverlay() {
        val prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val density = resources.displayMetrics.density

        findViewById<View>(R.id.btnCloseSettings).setOnClickListener {
            launcherSettingsOverlay.visibility = View.GONE
        }

        btnUnitKmh.setOnClickListener {
            useMph = false
            prefs.edit().putBoolean(KEY_USE_MPH, false).apply()
            txtSpeedUnit.text = "km/h"
            if (lastLocation != null) {
                lastLocation?.let { onLocationChanged(it) }
            } else {
                txtLeftPageSpeed.text = "0 km/h"
            }
            renderObdGauges(lastObdSnapshot)
            syncSettingsOverlayUi()
        }

        btnUnitMph.setOnClickListener {
            useMph = true
            prefs.edit().putBoolean(KEY_USE_MPH, true).apply()
            txtSpeedUnit.text = "mph"
            if (lastLocation != null) {
                lastLocation?.let { onLocationChanged(it) }
            } else {
                txtLeftPageSpeed.text = "0 mph"
            }
            renderObdGauges(lastObdSnapshot)
            syncSettingsOverlayUi()
        }

        btnLayoutClassic.setOnClickListener {
            homeLayout = LAYOUT_CLASSIC
            prefs.edit().putString(KEY_HOME_LAYOUT, LAYOUT_CLASSIC).apply()
            applyHomeLayout()
            syncSettingsOverlayUi()
        }

        btnLayoutCenterSpeed.setOnClickListener {
            homeLayout = LAYOUT_CENTER_SPEED
            prefs.edit().putString(KEY_HOME_LAYOUT, LAYOUT_CENTER_SPEED).apply()
            applyHomeLayout()
            syncSettingsOverlayUi()
        }

        btnLeftCarSpeed.setOnClickListener {
            showMapCard = false
            prefs.edit().putBoolean(KEY_SHOW_MAP, false).apply()
            syncLeftCardVisibility()
            syncSettingsOverlayUi()
        }

        btnLeftComaps.setOnClickListener {
            showMapCard = true
            prefs.edit().putBoolean(KEY_SHOW_MAP, true).apply()
            syncLeftCardVisibility()
            syncSettingsOverlayUi()
        }

        btnCarGeneric.setOnClickListener {
            carGraphic = "generic"
            prefs.edit().putString(KEY_CAR_GRAPHIC, "generic").apply()
            applyCarGraphic()
            syncSettingsOverlayUi()
        }

        btnCarFusion.setOnClickListener {
            carGraphic = "fusion"
            prefs.edit().putString(KEY_CAR_GRAPHIC, "fusion").apply()
            applyCarGraphic()
            syncSettingsOverlayUi()
        }

        findViewById<View>(R.id.btnOpenDockIcons).setOnClickListener {
            launcherSettingsOverlay.visibility = View.GONE
            openMaterialIconPickerOverlay(0)
        }

        themePresets.forEachIndexed { idx, preset ->
            themeLabels[idx].text = preset.name
            themeDots[idx].background = GradientDrawable().apply {
                shape = GradientDrawable.OVAL
                setColor(Color.parseColor(preset.accent))
                setStroke((1.5f * density).toInt(), Color.parseColor("#66FFFFFF"))
            }
            themeButtons[idx].setOnClickListener {
                currentThemeId = preset.id
                prefs.edit().putString(KEY_THEME_ID, preset.id).apply()
                applyColorTheme(preset.id)
                syncSettingsOverlayUi()
            }
        }

        findViewById<View>(R.id.btnEditGithubRepo).setOnClickListener {
            promptForGithubRepo(runCheckAfter = false)
        }
        txtSettingsRepo.setOnClickListener {
            promptForGithubRepo(runCheckAfter = false)
        }

        findViewById<View>(R.id.btnCheckGithubUpdate).setOnClickListener {
            checkForGithubUpdate()
        }

        findViewById<View>(R.id.btnPermNotif).setOnClickListener {
            try {
                startActivity(Intent(Settings.ACTION_NOTIFICATION_LISTENER_SETTINGS))
            } catch (_: Exception) {
            }
        }

        findViewById<View>(R.id.btnDefaultHome).setOnClickListener {
            try {
                startActivity(Intent(Settings.ACTION_HOME_SETTINGS))
            } catch (_: Exception) {
            }
        }

        findViewById<View>(R.id.btnResetDock).setOnClickListener {
            val editor = prefs.edit()
            for (i in 0..6) {
                editor.remove("\$KEY_DOCK_PREFIX\$i")
                editor.remove("\$KEY_DOCK_ICON_PREFIX\$i")
            }
            editor.apply()
            setupCustomizableDock()
            refreshIconPickerOverlayUi()
        }

        btnPipSetup.setOnClickListener {
            showPipSetupDialog()
        }

        findViewById<View>(R.id.btnSystemSettings).setOnClickListener {
            val carSettings = packageManager.getLaunchIntentForPackage("com.hcn.autosetting")
            if (carSettings != null) {
                startActivity(carSettings)
            } else {
                startActivity(Intent(Settings.ACTION_SETTINGS))
            }
        }

        syncSettingsOverlayUi()
        refreshPipHintUi()
    }

    private fun stylePillButton(btn: TextView, active: Boolean) {
        if (active) {
            btn.setBackgroundResource(R.drawable.bg_pill_active)
            btn.setTextColor(Color.parseColor("#1E1B4B"))
        } else {
            btn.setBackgroundResource(R.drawable.bg_pill_inactive)
            btn.setTextColor(Color.parseColor("#E6FFFFFF"))
        }
    }

    private fun applyCarGraphic() {
        imgCarRoad.setImageResource(
            if (carGraphic == "fusion") R.drawable.bg_car_fusion_road else R.drawable.bg_car_generic_road
        )
    }

    private fun applyHomeLayout() {
        val density = resources.displayMetrics.density
        val isCenterSpeed = homeLayout == LAYOUT_CENTER_SPEED
        val gapPx = (14f * density).toInt()

        val desiredFirst = if (isCenterSpeed) colClockBt else colSpeed
        if (pageMainHomeColumns.getChildAt(0) !== desiredFirst) {
            pageMainHomeColumns.removeView(colSpeed)
            pageMainHomeColumns.removeView(colClockBt)
            if (isCenterSpeed) {
                pageMainHomeColumns.addView(colClockBt, 0)
                pageMainHomeColumns.addView(colSpeed, 1)
            } else {
                pageMainHomeColumns.addView(colSpeed, 0)
                pageMainHomeColumns.addView(colClockBt, 1)
            }
        }

        (colSpeed.layoutParams as? LinearLayout.LayoutParams)?.let { lp ->
            lp.weight = 35f
            lp.marginEnd = gapPx
            colSpeed.layoutParams = lp
        }
        (colClockBt.layoutParams as? LinearLayout.LayoutParams)?.let { lp ->
            lp.weight = 32.5f
            lp.marginEnd = gapPx
            colClockBt.layoutParams = lp
        }
        // Keep Speed Card at full 100% height in both Classic and Center Speed layouts
        (leftHeroCardView.layoutParams as? LinearLayout.LayoutParams)?.let { lp ->
            lp.weight = 100f
            lp.bottomMargin = 0
            leftHeroCardView.layoutParams = lp
        }
        colSpeedSpacer.visibility = View.GONE
        pageMainHomeColumns.requestLayout()
    }

    private fun syncSettingsOverlayUi() {
        val density = resources.displayMetrics.density
        stylePillButton(btnUnitKmh, !useMph)
        stylePillButton(btnUnitMph, useMph)
        stylePillButton(btnLayoutClassic, homeLayout != LAYOUT_CENTER_SPEED)
        stylePillButton(btnLayoutCenterSpeed, homeLayout == LAYOUT_CENTER_SPEED)
        stylePillButton(btnLeftCarSpeed, !showMapCard)
        stylePillButton(btnLeftComaps, showMapCard)
        stylePillButton(btnCarGeneric, carGraphic != "fusion")
        stylePillButton(btnCarFusion, carGraphic == "fusion")

        themePresets.forEachIndexed { idx, preset ->
            val isSelected = currentThemeId == preset.id
            val bg = GradientDrawable().apply {
                shape = GradientDrawable.RECTANGLE
                cornerRadius = 10f * density
                setColor(Color.parseColor(if (isSelected) "#40FFFFFF" else "#16FFFFFF"))
                setStroke(
                    (if (isSelected) 1.5f * density else 1f * density).toInt(),
                    Color.parseColor(if (isSelected) "#99FFFFFF" else "#28FFFFFF")
                )
            }
            themeButtons[idx].background = bg
            themeLabels[idx].setTextColor(Color.parseColor(if (isSelected) "#FFFFFF" else "#D9FFFFFF"))
        }

        txtSettingsVersion.text = "v\${getInstalledVersionName()}"
        val repo = getConfiguredGithubRepo()
        txtSettingsRepo.text = if (repo.isNotBlank()) "Repo: \$repo" else "Repo: Tap to set owner/repo"
        refreshPipHintUi()
    }

    private fun isFreeformSupportEnabled(): Boolean {
        return try {
            Settings.Global.getInt(contentResolver, "enable_freeform_support", 0) == 1
        } catch (_: Exception) {
            false
        }
    }

    private fun refreshPipHintUi() {
        txtLeftCardHint.text = when (navLaunchMode) {
            NAV_MODE_IN_CARD -> "Tap for Map · Hold for CoMaps"
            NAV_MODE_WINDOW -> "Tap for CoMaps Window"
            else -> "Tap for CoMaps"
        }
        btnPipSetup.text = when (navLaunchMode) {
            NAV_MODE_IN_CARD -> "Nav: In-Card"
            NAV_MODE_WINDOW -> "Nav: Window"
            else -> "Nav: Full"
        }
        stylePillButton(btnPipSetup, false)
    }

    private fun showPipSetupDialog() {
        val prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val modes = arrayOf(
            "In-Card Live Map (Recommended — no window bar)",
            "CoMaps Full Screen (Clean full-screen nav)",
            "CoMaps Floating Window (Android Freeform)"
        )
        val modeKeys = arrayOf(NAV_MODE_IN_CARD, NAV_MODE_FULLSCREEN, NAV_MODE_WINDOW)
        val checkedIdx = modeKeys.indexOf(navLaunchMode).coerceAtLeast(0)

        AlertDialog.Builder(this)
            .setTitle("Navigation Button Mode")
            .setSingleChoiceItems(modes, checkedIdx) { dialog, which ->
                navLaunchMode = modeKeys[which]
                prefs.edit().putString(KEY_NAV_LAUNCH_MODE, navLaunchMode).apply()
                refreshPipHintUi()
                if (navLaunchMode == NAV_MODE_WINDOW && !isFreeformSupportEnabled()) {
                    Toast.makeText(
                        this,
                        "Tip: Android Freeform shows a floating window; CoMaps does not support native Android PiP.",
                        Toast.LENGTH_LONG
                    ).show()
                }
                dialog.dismiss()
            }
            .setNeutralButton("Android Dev Options") { _, _ ->
                try {
                    startActivity(Intent(Settings.ACTION_APPLICATION_DEVELOPMENT_SETTINGS))
                } catch (_: Exception) {
                    try {
                        startActivity(Intent(Settings.ACTION_DEVICE_INFO_SETTINGS))
                    } catch (_: Exception) {
                        startActivity(Intent(Settings.ACTION_SETTINGS))
                    }
                }
            }
            .setNegativeButton("Close", null)
            .show()
    }

    private fun withHexAlpha(alphaHex: String, colorHex: String): Int {
        return Color.parseColor("#\$alphaHex\${colorHex.removePrefix("#")}")
    }

    private fun applyColorTheme(themeId: String) {
        val preset = themePresets.firstOrNull { it.id == themeId } ?: return
        val density = resources.displayMetrics.density

        rootWallpaper.background = GradientDrawable(
            GradientDrawable.Orientation.TL_BR,
            intArrayOf(
                Color.parseColor(preset.bgStart),
                Color.parseColor(preset.background),
                Color.parseColor(preset.bgEnd)
            )
        )
        bottomDockBar.setBackgroundColor(withHexAlpha("88", preset.dockBg))

        val makeGlassCard = { radiusDp: Float ->
            GradientDrawable().apply {
                shape = GradientDrawable.RECTANGLE
                cornerRadius = radiusDp * density
                setColor(withHexAlpha("4D", preset.cardBg))
                setStroke((1f * density).toInt(), withHexAlpha("38", preset.border))
            }
        }
        clockCard.background = makeGlassCard(18f)
        middleStatusCard.background = makeGlassCard(18f)
        obdGaugeCards.forEach { it.background = makeGlassCard(18f) }

        rightMusicCard.background = GradientDrawable(
            GradientDrawable.Orientation.TL_BR,
            intArrayOf(
                Color.parseColor(preset.accentSoft),
                Color.parseColor(preset.surfaceAlt)
            )
        ).apply {
            cornerRadius = 18f * density
            setStroke((1f * density).toInt(), withHexAlpha("38", preset.border))
        }
        mediaVisualizer.setAccentColor(Color.parseColor(preset.accent))

        val overlayBg = withHexAlpha("F4", preset.background)
        launcherSettingsOverlay.setBackgroundColor(overlayBg)
        materialIconPickerOverlay.setBackgroundColor(overlayBg)
        appDrawerOverlay.setBackgroundColor(withHexAlpha("EB", preset.background))

        val makeSettingsCard = {
            GradientDrawable().apply {
                shape = GradientDrawable.RECTANGLE
                cornerRadius = 14f * density
                setColor(withHexAlpha("70", preset.cardBg))
                setStroke((1f * density).toInt(), withHexAlpha("55", preset.border))
            }
        }
        settingsLeftCard.background = makeSettingsCard()
        settingsRightCard.background = makeSettingsCard()
    }

    private fun openMaterialIconPickerOverlay(slotIndex: Int) {
        selectedIconPickerSlot = slotIndex.coerceIn(0, dockButtons.lastIndex)
        launcherSettingsOverlay.visibility = View.GONE
        appDrawerOverlay.visibility = View.GONE
        refreshIconPickerOverlayUi()
        materialIconPickerOverlay.visibility = View.VISIBLE
    }

    private fun setupMaterialIconPickerOverlay() {
        val prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val density = resources.displayMetrics.density

        findViewById<View>(R.id.btnCloseIconPicker).setOnClickListener {
            materialIconPickerOverlay.visibility = View.GONE
        }

        findViewById<View>(R.id.btnIconPickerUseApp).setOnClickListener {
            val idx = selectedIconPickerSlot
            val fallback = defaultDockSlots[idx]
            val currentPkg = prefs.getString("\$KEY_DOCK_PREFIX\$idx", fallback.packageName)
                ?: fallback.packageName
            prefs.edit().putString("\$KEY_DOCK_ICON_PREFIX\$idx", "app").apply()
            bindDockButtonVisual(idx, dockButtons[idx], currentPkg, fallback)
            refreshIconPickerOverlayUi()
        }

        iconSlotTabs.forEachIndexed { idx, tab ->
            tab.setOnClickListener {
                selectedIconPickerSlot = idx
                refreshIconPickerOverlayUi()
            }
        }

        iconPickerRecycler.layoutManager = GridLayoutManager(this, 6)
        iconPickerRecycler.adapter = object : RecyclerView.Adapter<RecyclerView.ViewHolder>() {
            override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): RecyclerView.ViewHolder {
                val cell = LinearLayout(parent.context).apply {
                    orientation = LinearLayout.VERTICAL
                    gravity = android.view.Gravity.CENTER
                    setPadding(
                        (8 * density).toInt(),
                        (10 * density).toInt(),
                        (8 * density).toInt(),
                        (10 * density).toInt()
                    )
                    layoutParams = ViewGroup.MarginLayoutParams(
                        ViewGroup.LayoutParams.MATCH_PARENT,
                        (84 * density).toInt()
                    ).apply {
                        val m = (4 * density).toInt()
                        setMargins(m, m, m, m)
                    }
                }
                val img = ImageView(parent.context).apply {
                    id = android.R.id.icon
                    layoutParams = LinearLayout.LayoutParams((32 * density).toInt(), (32 * density).toInt())
                    scaleType = ImageView.ScaleType.FIT_CENTER
                }
                val txt = TextView(parent.context).apply {
                    id = android.R.id.text1
                    textSize = 12f
                    maxLines = 1
                    ellipsize = android.text.TextUtils.TruncateAt.END
                    gravity = android.view.Gravity.CENTER
                    setPadding(0, (4 * density).toInt(), 0, 0)
                }
                cell.addView(img)
                cell.addView(txt)
                return object : RecyclerView.ViewHolder(cell) {}
            }

            override fun getItemCount() = materialDockIcons.size

            override fun onBindViewHolder(holder: RecyclerView.ViewHolder, position: Int) {
                val (key, label, resId) = materialDockIcons[position]
                val activeKey = getActiveMaterialIconKey(selectedIconPickerSlot)
                val isSelected = activeKey == key

                val cell = holder.itemView as LinearLayout
                val img = cell.findViewById<ImageView>(android.R.id.icon)
                val txt = cell.findViewById<TextView>(android.R.id.text1)

                img.setImageResource(resId)
                txt.text = label
                if (isSelected) {
                    cell.setBackgroundResource(R.drawable.bg_pill_active)
                    img.setColorFilter(Color.parseColor("#1E1B4B"))
                    txt.setTextColor(Color.parseColor("#1E1B4B"))
                } else {
                    cell.setBackgroundResource(R.drawable.bg_pill_inactive)
                    img.clearColorFilter()
                    txt.setTextColor(Color.parseColor("#FFFFFF"))
                }

                cell.setOnClickListener {
                    val idx = selectedIconPickerSlot
                    val fallback = defaultDockSlots[idx]
                    val currentPkg = prefs.getString("\$KEY_DOCK_PREFIX\$idx", fallback.packageName)
                        ?: fallback.packageName
                    prefs.edit().putString("\$KEY_DOCK_ICON_PREFIX\$idx", "material:\$key").apply()
                    bindDockButtonVisual(idx, dockButtons[idx], currentPkg, fallback)
                    refreshIconPickerOverlayUi()
                }
            }
        }
    }

    private fun getActiveMaterialIconKey(slotIdx: Int): String? {
        val prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val saved = prefs.getString("\$KEY_DOCK_ICON_PREFIX\$slotIdx", "") ?: ""
        if (saved.startsWith("material:")) return saved.removePrefix("material:")
        if (saved == "app") return null
        val fallback = defaultDockSlots[slotIdx]
        val currentPkg = prefs.getString("\$KEY_DOCK_PREFIX\$slotIdx", fallback.packageName)
            ?: fallback.packageName
        if (currentPkg == DRAWER_SENTINEL) return "apps"
        if (currentPkg == LAUNCHER_SETTINGS_SENTINEL) return "settings"
        if (currentPkg == fallback.packageName) {
            return materialDockIcons.firstOrNull { it.third == fallback.fallbackIconRes }?.first
        }
        return null
    }

    private fun refreshIconPickerOverlayUi() {
        txtIconPickerTitle.text = "Material Icons — Dock Slot #\${selectedIconPickerSlot + 1}"
        iconSlotTabs.forEachIndexed { idx, tab ->
            val active = idx == selectedIconPickerSlot
            val img = iconSlotImgs[idx]
            val num = iconSlotNums[idx]
            val activeKey = getActiveMaterialIconKey(idx)
            val materialMatch = activeKey?.let { k -> materialDockIcons.firstOrNull { it.first == k } }

            if (materialMatch != null) {
                img.setImageResource(materialMatch.third)
            } else {
                img.setImageDrawable(dockButtons[idx].drawable)
            }

            if (active) {
                tab.setBackgroundResource(R.drawable.bg_pill_active)
                num.setTextColor(Color.parseColor("#1E1B4B"))
                if (materialMatch != null) {
                    img.setColorFilter(Color.parseColor("#1E1B4B"))
                } else {
                    img.clearColorFilter()
                }
            } else {
                tab.setBackgroundResource(R.drawable.bg_pill_inactive)
                num.setTextColor(Color.parseColor("#E6FFFFFF"))
                img.clearColorFilter()
            }
        }
        iconPickerRecycler.adapter?.notifyDataSetChanged()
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
                syncSettingsOverlayUi()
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
            val result = LauncherUpdater.downloadApk(
                applicationContext,
                release.apkUrl,
                release.versionName
            ) { pct ->
                runOnUiThread {
                    if (progressDialog.isShowing) {
                        val status = if (pct >= 100) "Verifying \${release.apkName}..." else "Downloading \${release.apkName} (\$pct%)..."
                        progressDialog.setMessage(status)
                    }
                }
            }
            if (isFinishing || isDestroyed) return@launch
            if (progressDialog.isShowing) {
                progressDialog.dismiss()
            }
            result.onSuccess { apkFile ->
                getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
                    .edit()
                    .putString(KEY_PENDING_UPDATE_VERSION, release.versionName)
                    .apply()
                // Let the progress dialog window detach cleanly before starting Android's PackageInstaller
                rootWallpaper.postDelayed({
                    if (isFinishing || isDestroyed) return@postDelayed
                    try {
                        val started = LauncherUpdater.installApk(this@MainActivity, apkFile)
                        if (!started) {
                            AlertDialog.Builder(this@MainActivity)
                                .setTitle("Allow App Installs")
                                .setMessage("Enable 'Allow from this source' for ZA001 Car Launcher, then press Back and tap Install Now.")
                                .setPositiveButton("Install Now") { _, _ ->
                                    try {
                                        LauncherUpdater.installApk(this@MainActivity, apkFile)
                                    } catch (e: Exception) {
                                        Toast.makeText(
                                            this@MainActivity,
                                            "Could not open installer: \${e.message}",
                                            Toast.LENGTH_LONG
                                        ).show()
                                    }
                                }
                                .setNegativeButton("Close", null)
                                .show()
                        }
                    } catch (e: Exception) {
                        AlertDialog.Builder(this@MainActivity)
                            .setTitle("Could Not Open Installer")
                            .setMessage(e.message ?: "Android Package Installer failed to open.")
                            .setPositiveButton("Retry") { _, _ ->
                                try {
                                    LauncherUpdater.installApk(this@MainActivity, apkFile)
                                } catch (_: Exception) {
                                }
                            }
                            .setNegativeButton("Close", null)
                            .show()
                    }
                }, 150L)
            }.onFailure { err ->
                AlertDialog.Builder(this@MainActivity)
                    .setTitle("Download Failed")
                    .setMessage(err.message ?: "Failed to download APK.")
                    .setPositiveButton("OK", null)
                    .show()
            }
        }
    }

    private fun setupCustomizableDock() {
        val prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        dockButtons.forEachIndexed { idx, btn ->
            val fallback = defaultDockSlots[idx]
            val assignedPkg = prefs.getString("\$KEY_DOCK_PREFIX\$idx", fallback.packageName)
                ?: fallback.packageName

            bindDockButtonVisual(idx, btn, assignedPkg, fallback)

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
                        toggleCoMapsPipFromDock()
                    }
                    else -> launchPackage(currentPkg)
                }
            }

            // Long-press any of the 7 dock icons to swap its app or pick a Material Icon
            btn.setOnLongClickListener {
                showDockSlotOptionsDialog(idx, btn, fallback)
                true
            }
        }
    }

    private fun showDockSlotOptionsDialog(
        idx: Int,
        btn: ImageButton,
        fallback: DockSlotDefault
    ) {
        val prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val options = arrayOf(
            "Change App",
            "Change Icon (Material Icons)",
            "Reset Slot to Default"
        )
        AlertDialog.Builder(this)
            .setTitle("Customize Dock Slot #\${idx + 1}")
            .setItems(options) { _, which ->
                when (which) {
                    0 -> showAppPickerForKey(
                        "\$KEY_DOCK_PREFIX\$idx",
                        "Choose App for Dock Slot #\${idx + 1}",
                        includeDrawer = true
                    ) { chosen ->
                        if (chosen == DRAWER_SENTINEL || chosen == LAUNCHER_SETTINGS_SENTINEL) {
                            prefs.edit().remove("\$KEY_DOCK_ICON_PREFIX\$idx").apply()
                        }
                        bindDockButtonVisual(idx, btn, chosen, fallback)
                    }
                    1 -> openMaterialIconPickerOverlay(idx)
                    2 -> {
                        prefs.edit()
                            .remove("\$KEY_DOCK_PREFIX\$idx")
                            .remove("\$KEY_DOCK_ICON_PREFIX\$idx")
                            .apply()
                        bindDockButtonVisual(idx, btn, fallback.packageName, fallback)
                    }
                }
            }
            .setNegativeButton("Cancel", null)
            .show()
    }

    private fun bindDockButtonVisual(
        idx: Int,
        btn: ImageButton,
        pkg: String,
        fallback: DockSlotDefault
    ) {
        val prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val savedIcon = prefs.getString("\$KEY_DOCK_ICON_PREFIX\$idx", "") ?: ""
        if (savedIcon.startsWith("material:")) {
            val key = savedIcon.removePrefix("material:")
            val match = materialDockIcons.firstOrNull { it.first == key }
            if (match != null) {
                btn.imageTintList = null
                btn.setImageResource(match.third)
                return
            }
        }
        if (savedIcon != "app") {
            if (pkg == DRAWER_SENTINEL) {
                btn.imageTintList = null
                btn.setImageResource(R.drawable.ic_dock_apps)
                return
            }
            if (pkg == LAUNCHER_SETTINGS_SENTINEL) {
                btn.imageTintList = null
                btn.setImageResource(R.drawable.ic_dock_settings)
                return
            }
            if (pkg == fallback.packageName) {
                btn.imageTintList = null
                btn.setImageResource(fallback.fallbackIconRes)
                return
            }
        }
        if (pkg == DRAWER_SENTINEL) {
            btn.imageTintList = null
            btn.setImageResource(R.drawable.ic_dock_apps)
            return
        }
        if (pkg == LAUNCHER_SETTINGS_SENTINEL) {
            btn.imageTintList = null
            btn.setImageResource(R.drawable.ic_dock_settings)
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
            labels.add("Launcher Options (Built-In)")
            targets.add(LAUNCHER_SETTINGS_SENTINEL)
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

    private fun computeLeftCardBounds(): Rect {
        val dm = resources.displayMetrics
        val insetPx = (2f * dm.density).toInt()
        val leftCard = findViewById<View>(R.id.leftHeroCard)
        val cardLoc = IntArray(2)
        leftCard.getLocationOnScreen(cardLoc)
        val dockLoc = IntArray(2)
        bottomDockBar.getLocationOnScreen(dockLoc)

        val validCard = leftCard.width > 100 && leftCard.height > 100 &&
            cardLoc[0] >= 0 && cardLoc[0] < dm.widthPixels / 2
        val leftPx = (if (validCard) cardLoc[0] else (dm.widthPixels * 0.015f).toInt()) + insetPx
        val topPx = (if (validCard) cardLoc[1] else (dm.heightPixels * 0.065f).toInt()) + insetPx
        val rightPx = (if (validCard) cardLoc[0] + leftCard.width else (dm.widthPixels * 0.345f).toInt()) - insetPx
        val rawBottom = (if (validCard) cardLoc[1] + leftCard.height else (dm.heightPixels - (100f * dm.density).toInt())) - insetPx
        val dockClearBottom = if (dockLoc[1] > topPx + 120) dockLoc[1] - (8f * dm.density).toInt() else rawBottom
        val bottomPx = minOf(rawBottom, dockClearBottom)
        return Rect(leftPx, topPx, maxOf(rightPx, leftPx + 200), maxOf(bottomPx, topPx + 200))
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

        // Do NOT set FLAG_ACTIVITY_LAUNCH_ADJACENT — on Android head units it triggers
        // split-screen or oversized floating windows that cover the clock, BT card, and dock.
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)

        if (freeformCardBounds && Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) {
            if (workspacePager.currentPage != 1) {
                workspacePager.snapToPage(1, smooth = false)
                workspacePager.post { launchCoMaps(freeformCardBounds = true) }
                return
            }

            try {
                val bounds = computeLeftCardBounds()
                val opts = ActivityOptions.makeBasic().setLaunchBounds(bounds)
                val bundle = opts.toBundle() ?: Bundle()
                bundle.putInt("android.activity.windowingMode", WINDOWING_MODE_FREEFORM)
                isCoMapsPipActive = true
                startActivity(intent, bundle)
                return
            } catch (_: Exception) {
            }
        }
        isCoMapsPipActive = false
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

    private fun switchMediaSource(toRadio: Boolean) {
        showingRadioSource = toRadio
        txtMediaSourceBadge.text = if (toRadio) "NavRadio+" else "BT Music"
        imgMediaSourceIcon.setImageResource(
            if (toRadio) R.drawable.ic_dock_radio else R.drawable.ic_dock_bluetooth
        )
        mediaVisualizer.setPlaying(true)
        if (toRadio) {
            launchPackage("${cfg.radioPackage}")
        } else {
            launchBtMusicPlayer()
        }
    }

    @SuppressLint("ClickableViewAccessibility")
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
            switchMediaSource(!showingRadioSource)
        }
        // Long-press the shared Media Card to grant Notification Listener permission for BT & NavRadio+
        rightMusicCard.setOnLongClickListener {
            startActivity(Intent(Settings.ACTION_NOTIFICATION_LISTENER_SETTINGS))
            true
        }

        // Swipe left or right on the Media Card to switch between NavRadio+ and Bluetooth Music
        val touchSlop = ViewConfiguration.get(this).scaledTouchSlop
        val swipeThresholdPx = 45f * resources.displayMetrics.density
        val maxVisualDragPx = 44f * resources.displayMetrics.density
        var downX = 0f
        var downY = 0f
        var isSwipingCard = false

        rightMusicCard.setOnTouchListener { v, event ->
            when (event.actionMasked) {
                MotionEvent.ACTION_DOWN -> {
                    downX = event.x
                    downY = event.y
                    isSwipingCard = false
                    workspacePager.requestDisallowInterceptTouchEvent(true)
                    false
                }
                MotionEvent.ACTION_MOVE -> {
                    val dx = event.x - downX
                    val dy = event.y - downY
                    if (!isSwipingCard && abs(dx) > touchSlop && abs(dx) > abs(dy)) {
                        isSwipingCard = true
                        v.cancelLongPress()
                    }
                    if (isSwipingCard) {
                        val drag = dx.coerceIn(-maxVisualDragPx, maxVisualDragPx)
                        txtTrackTitle.translationX = drag
                        txtTrackArtist.translationX = drag
                        true
                    } else {
                        false
                    }
                }
                MotionEvent.ACTION_UP -> {
                    workspacePager.requestDisallowInterceptTouchEvent(false)
                    val dx = event.x - downX
                    if (isSwipingCard) {
                        isSwipingCard = false
                        txtTrackTitle.animate().translationX(0f).setDuration(180).start()
                        txtTrackArtist.animate().translationX(0f).setDuration(180).start()
                        if (abs(dx) >= swipeThresholdPx) {
                            switchMediaSource(!showingRadioSource)
                        }
                        true
                    } else {
                        false
                    }
                }
                MotionEvent.ACTION_CANCEL -> {
                    workspacePager.requestDisallowInterceptTouchEvent(false)
                    if (isSwipingCard) {
                        isSwipingCard = false
                        txtTrackTitle.animate().translationX(0f).setDuration(150).start()
                        txtTrackArtist.animate().translationX(0f).setDuration(150).start()
                    }
                    false
                }
                else -> false
            }
        }

        MediaMonitorService.setStateListener { state ->
            runOnUiThread {
                showingRadioSource = state.isRadio
                txtMediaSourceBadge.text = if (state.isRadio) "NavRadio+" else "BT Music"
                imgMediaSourceIcon.setImageResource(
                    if (state.isRadio) R.drawable.ic_dock_radio else R.drawable.ic_dock_bluetooth
                )
                txtTrackTitle.text = state.title
                txtTrackArtist.text = state.artist
                btnMediaPlayPause.setImageResource(
                    if (state.isPlaying) R.drawable.ic_media_pause else R.drawable.ic_media_play
                )
                mediaVisualizer.setPlaying(state.isPlaying)
                refreshBluetoothStatus()
            }
        }
    }

    private fun resolveTargetDisplayLabel(target: String): String {
        if (target == DRAWER_SENTINEL) return "All Apps Drawer"
        if (target == LAUNCHER_SETTINGS_SENTINEL) return "Launcher Options"
        if (target == BT_MUSIC_SENTINEL) return "BT Music"
        return try {
            if (target.contains('/')) {
                val parts = target.split('/', limit = 2)
                packageManager.getActivityInfo(ComponentName(parts[0], parts[1]), 0)
                    .loadLabel(packageManager).toString()
            } else {
                val appInfo = packageManager.getApplicationInfo(target, 0)
                packageManager.getApplicationLabel(appInfo).toString()
            }
        } catch (_: Exception) {
            target.substringAfterLast('.').ifBlank { target }
        }
    }

    private fun showPinToDockDialog(targetPkg: String, appLabel: String) {
        val prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val slotLabels = defaultDockSlots.mapIndexed { idx, fallback ->
            val curPkg = prefs.getString("\$KEY_DOCK_PREFIX\$idx", fallback.packageName)
                ?: fallback.packageName
            "Dock Slot #\${idx + 1} (\${resolveTargetDisplayLabel(curPkg)})"
        }.toTypedArray()

        AlertDialog.Builder(this)
            .setTitle("Add \$appLabel to Bottom Bar")
            .setItems(slotLabels) { _, idx ->
                prefs.edit()
                    .putString("\$KEY_DOCK_PREFIX\$idx", targetPkg)
                    .remove("\$KEY_DOCK_ICON_PREFIX\$idx")
                    .apply()
                bindDockButtonVisual(idx, dockButtons[idx], targetPkg, defaultDockSlots[idx])
                Toast.makeText(
                    this,
                    "Added \$appLabel to Dock Slot #\${idx + 1}",
                    Toast.LENGTH_SHORT
                ).show()
            }
            .setNegativeButton("Cancel", null)
            .show()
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

            // Position 0 is built-in Launcher Options; positions 1..N are installed apps
            override fun getItemCount() = apps.size + 1

            override fun onBindViewHolder(holder: RecyclerView.ViewHolder, position: Int) {
                val icon = holder.itemView.findViewById<ImageView>(android.R.id.icon)
                val label = holder.itemView.findViewById<TextView>(android.R.id.text1)
                if (position == 0) {
                    icon.setImageResource(R.drawable.ic_dock_settings)
                    label.text = "Launcher Options"
                    holder.itemView.setOnClickListener {
                        appDrawerOverlay.visibility = View.GONE
                        showLauncherSettingsDialog()
                    }
                    holder.itemView.setOnLongClickListener {
                        showPinToDockDialog(LAUNCHER_SETTINGS_SENTINEL, "Launcher Options")
                        true
                    }
                    return
                }
                val info = apps[position - 1]
                val appLabel = info.loadLabel(packageManager).toString()
                icon.setImageDrawable(info.loadIcon(packageManager))
                label.text = appLabel
                holder.itemView.setOnClickListener {
                    appDrawerOverlay.visibility = View.GONE
                    launchComponent(info.activityInfo.packageName, info.activityInfo.name)
                }
                holder.itemView.setOnLongClickListener {
                    showPinToDockDialog(
                        "\${info.activityInfo.packageName}/\${info.activityInfo.name}",
                        appLabel
                    )
                    true
                }
            }
        }
    }

    @SuppressLint("MissingPermission")
    private fun requestGpsIfNeeded() {
        val prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val toRequest = mutableListOf<String>()
        val hasGps = ContextCompat.checkSelfPermission(this, Manifest.permission.ACCESS_FINE_LOCATION) ==
            PackageManager.PERMISSION_GRANTED
        if (!hasGps) {
            toRequest.add(Manifest.permission.ACCESS_FINE_LOCATION)
        }
        val hasAudio = ContextCompat.checkSelfPermission(this, Manifest.permission.RECORD_AUDIO) ==
            PackageManager.PERMISSION_GRANTED
        if (!hasAudio && !prefs.getBoolean(KEY_AUDIO_PERM_ASKED, false)) {
            prefs.edit().putBoolean(KEY_AUDIO_PERM_ASKED, true).apply()
            toRequest.add(Manifest.permission.RECORD_AUDIO)
        }
        if (toRequest.isNotEmpty()) {
            ActivityCompat.requestPermissions(this, toRequest.toTypedArray(), REQ_LOCATION_PERM)
        }
        if (hasGps) {
            startGpsUpdates()
        }
    }

    @SuppressLint("MissingPermission")
    private fun startGpsUpdates() {
        try {
            locationManager = getSystemService(Context.LOCATION_SERVICE) as LocationManager
            locationManager?.requestLocationUpdates(LocationManager.GPS_PROVIDER, 1000L, 2f, this)
        } catch (_: Throwable) {
        }
    }

    override fun onRequestPermissionsResult(
        requestCode: Int,
        permissions: Array<out String>,
        grantResults: IntArray
    ) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults)
        if (requestCode == REQ_LOCATION_PERM) {
            permissions.forEachIndexed { idx, perm ->
                if (idx < grantResults.size && grantResults[idx] == PackageManager.PERMISSION_GRANTED) {
                    if (perm == Manifest.permission.ACCESS_FINE_LOCATION) {
                        startGpsUpdates()
                    } else if (perm == Manifest.permission.RECORD_AUDIO) {
                        mediaVisualizer.onPermissionGranted()
                    }
                }
            }
        }
    }

    override fun onLocationChanged(location: Location) {
        lastLocation = location
        val rawSpeed = if (useMph) location.speed * 2.23694f else location.speed * 3.6f
        val spdInt = rawSpeed.toInt()
        txtSpeed.text = spdInt.toString()
        txtLeftPageSpeed.text = "\$spdInt \${if (useMph) "mph" else "km/h"}"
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
    override fun onBackPressed() {
        when {
            materialIconPickerOverlay.visibility == View.VISIBLE -> {
                materialIconPickerOverlay.visibility = View.GONE
            }
            launcherSettingsOverlay.visibility == View.VISIBLE -> {
                launcherSettingsOverlay.visibility = View.GONE
            }
            appDrawerOverlay.visibility == View.VISIBLE -> {
                appDrawerOverlay.visibility = View.GONE
            }
            workspacePager.currentPage != 1 -> {
                workspacePager.snapToPage(1, smooth = true)
            }
        }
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
            android:padding="16dp"
            android:scaleType="fitCenter"
            android:src="@drawable/${getAndroidDrawableName(s.iconKey)}" />`
    )
    .join('\n\n');

  const overlayBgHex = `#EB${palette.background.replace('#', '')}`;
  const settingsOverlayBgHex = `#F4${palette.background.replace('#', '')}`;
  const cardAlphaHex = `#4D${palette.cardBg.replace('#', '')}`;
  const settingsCardAlphaHex = `#70${palette.cardBg.replace('#', '')}`;
  const borderAlphaHex = `#38${palette.border.replace('#', '')}`;
  const settingsBorderAlphaHex = `#55${palette.border.replace('#', '')}`;

  const activityMainXml = `<?xml version="1.0" encoding="utf-8"?>
<FrameLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:id="@+id/rootWallpaper"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:background="@drawable/bg_wallpaper_stock">

    <!-- Stock-Matched 1280x720 3-Column Glass Layout + 7-Icon Bottom Dock -->
    <LinearLayout
        android:layout_width="match_parent"
        android:layout_height="match_parent"
        android:orientation="vertical"
        android:paddingTop="14dp">

        <!-- Swipeable 2-Page Workspace: Page 0 (Left Shortcuts Page) | Page 1 (Main Home Page) -->
        <${cfg.packageId}.LauncherPagerView
            android:id="@+id/workspacePager"
            android:layout_width="match_parent"
            android:layout_height="0dp"
            android:layout_weight="1"
            android:fillViewport="true"
            android:scrollbars="none">

            <LinearLayout
                android:layout_width="wrap_content"
                android:layout_height="match_parent"
                android:orientation="horizontal">

                <!-- PAGE 0 (LEFT PAGE): Live OBD-II Gauges (Vgate vLinker / ELM327 Classic Bluetooth) -->
                <LinearLayout
                    android:id="@+id/pageLeftObd"
                    android:layout_width="match_parent"
                    android:layout_height="match_parent"
                    android:orientation="vertical"
                    android:paddingHorizontal="18dp"
                    android:paddingBottom="6dp">

                    <LinearLayout
                        android:layout_width="match_parent"
                        android:layout_height="44dp"
                        android:layout_marginBottom="10dp"
                        android:gravity="center_vertical"
                        android:orientation="horizontal">

                        <TextView
                            android:layout_width="wrap_content"
                            android:layout_height="wrap_content"
                            android:text="OBD-II Live Gauges"
                            android:textColor="@color/launcher_text_primary"
                            android:textSize="20sp"
                            android:textStyle="bold" />

                        <TextView
                            android:id="@+id/btnObdConnect"
                            android:layout_width="wrap_content"
                            android:layout_height="36dp"
                            android:layout_marginStart="14dp"
                            android:background="@drawable/bg_pill_inactive"
                            android:clickable="true"
                            android:focusable="true"
                            android:gravity="center"
                            android:paddingHorizontal="14dp"
                            android:text="OBD · Tap to Connect"
                            android:textColor="@color/launcher_text_primary"
                            android:textSize="14sp"
                            android:textStyle="bold" />

                        <View
                            android:layout_width="0dp"
                            android:layout_height="1dp"
                            android:layout_weight="1" />

                        <TextView
                            android:id="@+id/txtLeftPageSpeed"
                            android:layout_width="wrap_content"
                            android:layout_height="wrap_content"
                            android:layout_marginEnd="10dp"
                            android:background="@drawable/bg_pill_inactive"
                            android:fontFamily="monospace"
                            android:paddingHorizontal="12dp"
                            android:paddingVertical="4dp"
                            android:text="0 ${cfg.speedUnit === 'MPH' ? 'mph' : 'km/h'}"
                            android:textColor="@color/launcher_text_primary"
                            android:textSize="14sp"
                            android:textStyle="bold" />

                        <TextView
                            android:id="@+id/txtLeftPageClock"
                            android:layout_width="wrap_content"
                            android:layout_height="wrap_content"
                            android:layout_marginEnd="12dp"
                            android:fontFamily="monospace"
                            android:text="1:13 PM"
                            android:textColor="@color/launcher_text_secondary"
                            android:textSize="15sp"
                            android:textStyle="bold" />

                        <TextView
                            android:id="@+id/btnGoToMainPage"
                            android:layout_width="wrap_content"
                            android:layout_height="38dp"
                            android:background="@drawable/bg_pill_inactive"
                            android:clickable="true"
                            android:focusable="true"
                            android:gravity="center"
                            android:paddingHorizontal="16dp"
                            android:text="Main Home ›"
                            android:textColor="@color/launcher_text_primary"
                            android:textSize="15sp"
                            android:textStyle="bold" />
                    </LinearLayout>

                    <!-- Row 1: RPM, Coolant Temp, Battery Voltage -->
                    <LinearLayout
                        android:layout_width="match_parent"
                        android:layout_height="0dp"
                        android:layout_marginBottom="12dp"
                        android:layout_weight="1"
                        android:orientation="horizontal">

${[
  { i: 0, title: 'ENGINE RPM', unit: 'RPM' },
  { i: 1, title: 'COOLANT TEMP', unit: cfg.speedUnit === 'MPH' ? '°F' : '°C' },
  { i: 2, title: 'BATTERY', unit: 'V' },
]
  .map(
    (g) => `                        <LinearLayout
                            android:id="@+id/obdCard${g.i}"
                            android:layout_width="0dp"
                            android:layout_height="match_parent"${g.i < 2 ? '\n                            android:layout_marginEnd="12dp"' : ''}
                            android:layout_weight="1"
                            android:background="@drawable/bg_glass_card"
                            android:clickable="true"
                            android:focusable="true"
                            android:orientation="vertical"
                            android:padding="18dp">

                            <LinearLayout
                                android:layout_width="match_parent"
                                android:layout_height="wrap_content"
                                android:gravity="center_vertical"
                                android:orientation="horizontal">

                                <TextView
                                    android:layout_width="0dp"
                                    android:layout_height="wrap_content"
                                    android:layout_weight="1"
                                    android:fontFamily="monospace"
                                    android:text="${g.title}"
                                    android:textColor="#CCFFFFFF"
                                    android:textSize="13sp"
                                    android:textStyle="bold" />

                                <TextView
                                    android:id="@+id/obdStatus${g.i}"
                                    android:layout_width="wrap_content"
                                    android:layout_height="wrap_content"
                                    android:ellipsize="end"
                                    android:maxLines="1"
                                    android:text="Waiting for adapter"
                                    android:textColor="#99FFFFFF"
                                    android:textSize="12sp" />
                            </LinearLayout>

                            <View
                                android:layout_width="match_parent"
                                android:layout_height="0dp"
                                android:layout_weight="1" />

                            <LinearLayout
                                android:layout_width="match_parent"
                                android:layout_height="wrap_content"
                                android:gravity="bottom"
                                android:orientation="horizontal">

                                <TextView
                                    android:id="@+id/obdVal${g.i}"
                                    android:layout_width="wrap_content"
                                    android:layout_height="wrap_content"
                                    android:text="--"
                                    android:textColor="@color/launcher_text_primary"
                                    android:textSize="54sp"
                                    android:textStyle="bold" />

                                <TextView
                                    android:id="@+id/obdUnit${g.i}"
                                    android:layout_width="wrap_content"
                                    android:layout_height="wrap_content"
                                    android:layout_marginStart="8dp"
                                    android:layout_marginBottom="6dp"
                                    android:text="${g.unit}"
                                    android:textColor="@color/launcher_text_secondary"
                                    android:textSize="20sp"
                                    android:textStyle="bold" />
                            </LinearLayout>

                            <View
                                android:layout_width="match_parent"
                                android:layout_height="0dp"
                                android:layout_weight="1" />

                            <ProgressBar
                                android:id="@+id/obdBar${g.i}"
                                style="?android:attr/progressBarStyleHorizontal"
                                android:layout_width="match_parent"
                                android:layout_height="10dp"
                                android:max="100"
                                android:progress="0"
                                android:progressBackgroundTint="#26FFFFFF"
                                android:progressTint="#38BDF8" />
                        </LinearLayout>`
  )
  .join('\n\n')}
                    </LinearLayout>

                    <!-- Row 2: Engine Load, Intake Air Temp, Throttle Position -->
                    <LinearLayout
                        android:layout_width="match_parent"
                        android:layout_height="0dp"
                        android:layout_weight="1"
                        android:orientation="horizontal">

${[
  { i: 3, title: 'ENGINE LOAD', unit: '%' },
  { i: 4, title: 'INTAKE AIR', unit: cfg.speedUnit === 'MPH' ? '°F' : '°C' },
  { i: 5, title: 'THROTTLE', unit: '%' },
]
  .map(
    (g) => `                        <LinearLayout
                            android:id="@+id/obdCard${g.i}"
                            android:layout_width="0dp"
                            android:layout_height="match_parent"${g.i < 5 ? '\n                            android:layout_marginEnd="12dp"' : ''}
                            android:layout_weight="1"
                            android:background="@drawable/bg_glass_card"
                            android:clickable="true"
                            android:focusable="true"
                            android:orientation="vertical"
                            android:padding="18dp">

                            <LinearLayout
                                android:layout_width="match_parent"
                                android:layout_height="wrap_content"
                                android:gravity="center_vertical"
                                android:orientation="horizontal">

                                <TextView
                                    android:layout_width="0dp"
                                    android:layout_height="wrap_content"
                                    android:layout_weight="1"
                                    android:fontFamily="monospace"
                                    android:text="${g.title}"
                                    android:textColor="#CCFFFFFF"
                                    android:textSize="13sp"
                                    android:textStyle="bold" />

                                <TextView
                                    android:id="@+id/obdStatus${g.i}"
                                    android:layout_width="wrap_content"
                                    android:layout_height="wrap_content"
                                    android:ellipsize="end"
                                    android:maxLines="1"
                                    android:text="Waiting for adapter"
                                    android:textColor="#99FFFFFF"
                                    android:textSize="12sp" />
                            </LinearLayout>

                            <View
                                android:layout_width="match_parent"
                                android:layout_height="0dp"
                                android:layout_weight="1" />

                            <LinearLayout
                                android:layout_width="match_parent"
                                android:layout_height="wrap_content"
                                android:gravity="bottom"
                                android:orientation="horizontal">

                                <TextView
                                    android:id="@+id/obdVal${g.i}"
                                    android:layout_width="wrap_content"
                                    android:layout_height="wrap_content"
                                    android:text="--"
                                    android:textColor="@color/launcher_text_primary"
                                    android:textSize="54sp"
                                    android:textStyle="bold" />

                                <TextView
                                    android:id="@+id/obdUnit${g.i}"
                                    android:layout_width="wrap_content"
                                    android:layout_height="wrap_content"
                                    android:layout_marginStart="8dp"
                                    android:layout_marginBottom="6dp"
                                    android:text="${g.unit}"
                                    android:textColor="@color/launcher_text_secondary"
                                    android:textSize="20sp"
                                    android:textStyle="bold" />
                            </LinearLayout>

                            <View
                                android:layout_width="match_parent"
                                android:layout_height="0dp"
                                android:layout_weight="1" />

                            <ProgressBar
                                android:id="@+id/obdBar${g.i}"
                                style="?android:attr/progressBarStyleHorizontal"
                                android:layout_width="match_parent"
                                android:layout_height="10dp"
                                android:max="100"
                                android:progress="0"
                                android:progressBackgroundTint="#26FFFFFF"
                                android:progressTint="#38BDF8" />
                        </LinearLayout>`
  )
  .join('\n\n')}
                    </LinearLayout>
                </LinearLayout>

                <!-- PAGE 1 (MAIN HOME PAGE): 3-Column Frosted Glass Layout -->
                <FrameLayout
                    android:id="@+id/pageMainHome"
                    android:layout_width="match_parent"
                    android:layout_height="match_parent">

                <LinearLayout
                    android:id="@+id/pageMainHomeColumns"
                    android:layout_width="match_parent"
                    android:layout_height="match_parent"
                    android:orientation="horizontal"
                    android:paddingHorizontal="18dp"
                    android:paddingBottom="6dp">

            <!-- SPEED / CAR / MAP HERO COLUMN (Left in Classic · Middle in Center Speed) -->
            <LinearLayout
                android:id="@+id/colSpeed"
                android:layout_width="0dp"
                android:layout_height="match_parent"
                android:layout_marginEnd="14dp"
                android:layout_weight="35"
                android:orientation="vertical">

            <FrameLayout
                android:id="@+id/leftHeroCard"
                android:layout_width="match_parent"
                android:layout_height="0dp"
                android:layout_weight="100"
                android:background="@drawable/bg_left_hero_card"
                android:clipToOutline="true">

                <ImageView
                    android:id="@+id/imgCarRoad"
                    android:layout_width="match_parent"
                    android:layout_height="match_parent"
                    android:contentDescription="Highway Car View"
                    android:scaleType="centerCrop"
                    android:src="@drawable/${cfg.carGraphic === 'fusion' ? 'bg_car_fusion_road' : 'bg_car_generic_road'}" />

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

                <!-- Shown ONLY when the Map view is visible so the Car & Speed view stays completely clean -->
                <LinearLayout
                    android:id="@+id/btnBackToCarView"
                    android:layout_width="wrap_content"
                    android:layout_height="wrap_content"
                    android:layout_gravity="top|end"
                    android:layout_margin="12dp"
                    android:background="@drawable/bg_map_overlay_btn"
                    android:clickable="true"
                    android:focusable="true"
                    android:gravity="center_vertical"
                    android:orientation="horizontal"
                    android:paddingHorizontal="12dp"
                    android:paddingVertical="8dp"
                    android:visibility="${cfg.leftCardMode === 'comaps-map' ? 'visible' : 'gone'}">

                    <ImageView
                        android:layout_width="18dp"
                        android:layout_height="18dp"
                        android:contentDescription="Car and Speed View"
                        android:src="@drawable/ic_dock_carlink" />

                    <TextView
                        android:layout_width="wrap_content"
                        android:layout_height="wrap_content"
                        android:layout_marginStart="6dp"
                        android:text="Car &amp; Speed"
                        android:textColor="@color/launcher_text_primary"
                        android:textSize="14sp"
                        android:textStyle="bold" />
                </LinearLayout>

                <!-- Bottom pill shown ONLY on the In-Card Map view to open CoMaps full-screen -->
                <LinearLayout
                    android:id="@+id/btnOpenCoMapsFull"
                    android:layout_width="wrap_content"
                    android:layout_height="wrap_content"
                    android:layout_gravity="bottom|center_horizontal"
                    android:layout_marginBottom="14dp"
                    android:background="@drawable/bg_map_overlay_btn"
                    android:clickable="true"
                    android:focusable="true"
                    android:gravity="center_vertical"
                    android:orientation="horizontal"
                    android:paddingHorizontal="14dp"
                    android:paddingVertical="8dp"
                    android:visibility="${cfg.leftCardMode === 'comaps-map' ? 'visible' : 'gone'}">

                    <ImageView
                        android:layout_width="16dp"
                        android:layout_height="16dp"
                        android:contentDescription="Open CoMaps"
                        android:src="@drawable/ic_dock_navigation" />

                    <TextView
                        android:layout_width="wrap_content"
                        android:layout_height="wrap_content"
                        android:layout_marginStart="6dp"
                        android:text="Open CoMaps"
                        android:textColor="@color/launcher_text_primary"
                        android:textSize="13sp"
                        android:textStyle="bold" />
                </LinearLayout>

                <TextView
                    android:id="@+id/txtLeftCardHint"
                    android:layout_width="wrap_content"
                    android:layout_height="wrap_content"
                    android:layout_gravity="bottom|center_horizontal"
                    android:layout_marginBottom="16dp"
                    android:text="Tap for Map · Hold for CoMaps"
                    android:textColor="@color/launcher_text_secondary"
                    android:textSize="12sp"
                    android:visibility="${cfg.leftCardMode === 'comaps-map' ? 'gone' : 'visible'}" />
            </FrameLayout>

            <View
                android:id="@+id/colSpeedSpacer"
                android:layout_width="match_parent"
                android:layout_height="0dp"
                android:layout_weight="28"
                android:visibility="gone" />
            </LinearLayout>

            <!-- CLOCK + BT CONNECTED COLUMN (Middle in Classic · Left in Center Speed) -->
            <LinearLayout
                android:id="@+id/colClockBt"
                android:layout_width="0dp"
                android:layout_height="match_parent"
                android:layout_marginEnd="14dp"
                android:layout_weight="32.5"
                android:orientation="vertical">

                <LinearLayout
                    android:layout_width="match_parent"
                    android:layout_height="0dp"
                    android:layout_marginBottom="12dp"
                    android:layout_weight="72"
                    android:orientation="vertical">

                        <!-- Clock & Date Frosted Card -->
                        <LinearLayout
                            android:id="@+id/clockCard"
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

                                    <ImageView
                                        android:id="@+id/imgBtStatusIcon"
                                        android:layout_width="46dp"
                                        android:layout_height="46dp"
                                        android:layout_marginBottom="6dp"
                                        android:contentDescription="Bluetooth Status"
                                        android:src="@drawable/ic_bt_disconnected" />

                                    <TextView
                                        android:id="@+id/txtBtStatusTitle"
                                        android:layout_width="wrap_content"
                                        android:layout_height="wrap_content"
                                        android:gravity="center"
                                        android:includeFontPadding="false"
                                        android:maxLines="1"
                                        android:text="BT Disconnected"
                                        android:textColor="@color/launcher_text_primary"
                                        android:textSize="26sp"
                                        android:textStyle="bold" />

                                    <TextView
                                        android:layout_width="wrap_content"
                                        android:layout_height="wrap_content"
                                        android:layout_marginTop="4dp"
                                        android:gravity="center"
                                        android:includeFontPadding="false"
                                        android:maxLines="1"
                                        android:text="Tap for Bluetooth"
                                        android:textColor="@color/launcher_text_secondary"
                                        android:textSize="16sp" />
                                </LinearLayout>
                            </FrameLayout>
                        </FrameLayout>
                </LinearLayout>

                <View
                    android:layout_width="match_parent"
                    android:layout_height="0dp"
                    android:layout_weight="28" />
            </LinearLayout>

            <!-- RIGHT MEDIA COLUMN (Always Same Spot on the Right in Both Layouts) -->
            <LinearLayout
                android:id="@+id/colMedia"
                android:layout_width="0dp"
                android:layout_height="match_parent"
                android:layout_weight="32.5"
                android:orientation="vertical">

                    <!-- RIGHT HERO CARD: Shared Dynamic Bluetooth Music & NavRadio+ Card -->
                    <LinearLayout
                        android:id="@+id/rightMusicCard"
                        android:layout_width="match_parent"
                        android:layout_height="0dp"
                        android:layout_marginBottom="12dp"
                        android:layout_weight="72"
                        android:background="@drawable/bg_music_card"
                        android:gravity="center_horizontal"
                        android:orientation="vertical"
                        android:padding="14dp">

                        <LinearLayout
                            android:layout_width="match_parent"
                            android:layout_height="wrap_content"
                            android:gravity="center_vertical"
                            android:orientation="horizontal">

                            <LinearLayout
                                android:id="@+id/btnMediaSourceSwitch"
                                android:layout_width="wrap_content"
                                android:layout_height="wrap_content"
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
                                android:layout_width="0dp"
                                android:layout_height="1dp"
                                android:layout_weight="1" />

                            <TextView
                                android:layout_width="wrap_content"
                                android:layout_height="wrap_content"
                                android:fontFamily="monospace"
                                android:text="‹ Swipe ›"
                                android:textColor="#80FFFFFF"
                                android:textSize="12sp" />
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

                        <${cfg.packageId}.AudioVisualizerView
                            android:id="@+id/mediaVisualizer"
                            android:layout_width="match_parent"
                            android:layout_height="38dp"
                            android:layout_marginHorizontal="10dp"
                            android:layout_marginBottom="10dp" />

                        <LinearLayout
                            android:layout_width="match_parent"
                            android:layout_height="78dp"
                            android:gravity="center"
                            android:orientation="horizontal">

                            <ImageButton
                                android:id="@+id/btnMediaPrev"
                                android:layout_width="62dp"
                                android:layout_height="62dp"
                                android:background="?attr/selectableItemBackgroundBorderless"
                                android:contentDescription="Previous"
                                android:padding="10dp"
                                android:scaleType="fitCenter"
                                android:src="@drawable/ic_media_prev" />

                            <ImageButton
                                android:id="@+id/btnMediaPlayPause"
                                android:layout_width="74dp"
                                android:layout_height="74dp"
                                android:layout_marginHorizontal="40dp"
                                android:background="@drawable/bg_play_circle"
                                android:contentDescription="Play or Pause"
                                android:padding="17dp"
                                android:scaleType="fitCenter"
                                android:src="@drawable/ic_media_pause" />

                            <ImageButton
                                android:id="@+id/btnMediaNext"
                                android:layout_width="62dp"
                                android:layout_height="62dp"
                                android:background="?attr/selectableItemBackgroundBorderless"
                                android:contentDescription="Next"
                                android:padding="10dp"
                                android:scaleType="fitCenter"
                                android:src="@drawable/ic_media_next" />
                        </LinearLayout>
                    </LinearLayout>

                <!-- Lower 28% Spacer (Preserves Exact Card Size & Position) -->
                <View
                    android:layout_width="match_parent"
                    android:layout_height="0dp"
                    android:layout_weight="28" />
            </LinearLayout>
                </LinearLayout>
                </FrameLayout>
            </LinearLayout>
        </${cfg.packageId}.LauncherPagerView>

        <!-- Page Indicator Dots (Tap or Swipe between Left Page and Main Home) -->
        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="18dp"
            android:gravity="center"
            android:orientation="horizontal">

            <View
                android:id="@+id/dotPage0"
                android:layout_width="7dp"
                android:layout_height="7dp"
                android:layout_marginEnd="8dp"
                android:clickable="true"
                android:focusable="true" />

            <View
                android:id="@+id/dotPage1"
                android:layout_width="20dp"
                android:layout_height="7dp"
                android:clickable="true"
                android:focusable="true" />
        </LinearLayout>

        <!-- BOTTOM 7-ICON DOCK BAR (Tap to Launch · Long-Press Any Icon to Change App or Material Icon) -->
        <LinearLayout
            android:id="@+id/bottomDockBar"
            android:layout_width="match_parent"
            android:layout_height="88dp"
            android:background="@color/launcher_dock_bg"
            android:gravity="center_vertical"
            android:orientation="horizontal"
            android:paddingHorizontal="16dp">

${dockButtonsXml}
        </LinearLayout>
    </LinearLayout>

    <!-- Full-Screen App Drawer Overlay -->
    <LinearLayout
        android:id="@+id/appDrawerOverlay"
        android:layout_width="match_parent"
        android:layout_height="match_parent"
        android:background="${overlayBgHex}"
        android:clickable="true"
        android:focusable="true"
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
                android:text="App Drawer (Tap to open · Hold any app to add to bottom bar)"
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

    <!-- Full-Screen Launcher Settings Overlay (Matches Preview Layout) -->
    <LinearLayout
        android:id="@+id/launcherSettingsOverlay"
        android:layout_width="match_parent"
        android:layout_height="match_parent"
        android:background="${settingsOverlayBgHex}"
        android:clickable="true"
        android:focusable="true"
        android:orientation="vertical"
        android:padding="24dp"
        android:visibility="gone">

        <!-- Header -->
        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:gravity="center_vertical"
            android:orientation="horizontal">

            <ImageView
                android:layout_width="26dp"
                android:layout_height="26dp"
                android:contentDescription="Settings"
                android:src="@drawable/ic_dock_settings"
                android:tint="#7DD3FC" />

            <TextView
                android:layout_width="0dp"
                android:layout_height="wrap_content"
                android:layout_marginStart="10dp"
                android:layout_weight="1"
                android:text="Launcher Settings"
                android:textColor="#FFFFFF"
                android:textSize="22sp"
                android:textStyle="bold" />

            <TextView
                android:id="@+id/btnCloseSettings"
                android:layout_width="wrap_content"
                android:layout_height="44dp"
                android:background="@drawable/bg_pill_active"
                android:clickable="true"
                android:focusable="true"
                android:gravity="center"
                android:paddingHorizontal="22dp"
                android:text="✕  Close"
                android:textColor="#1E1B4B"
                android:textSize="16sp"
                android:textStyle="bold" />
        </LinearLayout>

        <!-- 2-Column Frosted Glass Cards -->
        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="0dp"
            android:layout_marginTop="16dp"
            android:layout_weight="1"
            android:orientation="horizontal">

            <!-- Left Settings Card -->
            <LinearLayout
                android:id="@+id/settingsLeftCard"
                android:layout_width="0dp"
                android:layout_height="match_parent"
                android:layout_marginEnd="14dp"
                android:layout_weight="1"
                android:background="@drawable/bg_settings_card"
                android:orientation="vertical"
                android:padding="16dp">

                <!-- Speedometer Units -->
                <TextView
                    android:layout_width="wrap_content"
                    android:layout_height="wrap_content"
                    android:fontFamily="monospace"
                    android:text="SPEEDOMETER UNITS"
                    android:textColor="#B3FFFFFF"
                    android:textSize="12sp" />

                <LinearLayout
                    android:layout_width="match_parent"
                    android:layout_height="44dp"
                    android:layout_marginTop="6dp"
                    android:orientation="horizontal">

                    <TextView
                        android:id="@+id/btnUnitKmh"
                        android:layout_width="0dp"
                        android:layout_height="match_parent"
                        android:layout_marginEnd="8dp"
                        android:layout_weight="1"
                        android:background="@drawable/bg_pill_inactive"
                        android:clickable="true"
                        android:focusable="true"
                        android:gravity="center"
                        android:text="km/h"
                        android:textColor="#FFFFFF"
                        android:textSize="15sp"
                        android:textStyle="bold" />

                    <TextView
                        android:id="@+id/btnUnitMph"
                        android:layout_width="0dp"
                        android:layout_height="match_parent"
                        android:layout_weight="1"
                        android:background="@drawable/bg_pill_inactive"
                        android:clickable="true"
                        android:focusable="true"
                        android:gravity="center"
                        android:text="mph"
                        android:textColor="#FFFFFF"
                        android:textSize="15sp"
                        android:textStyle="bold" />
                </LinearLayout>

                <View
                    android:layout_width="match_parent"
                    android:layout_height="0dp"
                    android:layout_weight="1" />

                <!-- Home Layout -->
                <TextView
                    android:layout_width="wrap_content"
                    android:layout_height="wrap_content"
                    android:fontFamily="monospace"
                    android:text="HOME LAYOUT"
                    android:textColor="#B3FFFFFF"
                    android:textSize="12sp" />

                <LinearLayout
                    android:layout_width="match_parent"
                    android:layout_height="44dp"
                    android:layout_marginTop="6dp"
                    android:orientation="horizontal">

                    <TextView
                        android:id="@+id/btnLayoutClassic"
                        android:layout_width="0dp"
                        android:layout_height="match_parent"
                        android:layout_marginEnd="8dp"
                        android:layout_weight="1"
                        android:background="@drawable/bg_pill_inactive"
                        android:clickable="true"
                        android:focusable="true"
                        android:gravity="center"
                        android:text="Classic"
                        android:textColor="#FFFFFF"
                        android:textSize="15sp"
                        android:textStyle="bold" />

                    <TextView
                        android:id="@+id/btnLayoutCenterSpeed"
                        android:layout_width="0dp"
                        android:layout_height="match_parent"
                        android:layout_weight="1"
                        android:background="@drawable/bg_pill_inactive"
                        android:clickable="true"
                        android:focusable="true"
                        android:gravity="center"
                        android:text="Center Speed"
                        android:textColor="#FFFFFF"
                        android:textSize="15sp"
                        android:textStyle="bold" />
                </LinearLayout>

                <View
                    android:layout_width="match_parent"
                    android:layout_height="0dp"
                    android:layout_weight="1" />

                <!-- Speed Card View -->
                <TextView
                    android:layout_width="wrap_content"
                    android:layout_height="wrap_content"
                    android:fontFamily="monospace"
                    android:text="SPEED CARD VIEW"
                    android:textColor="#B3FFFFFF"
                    android:textSize="12sp" />

                <LinearLayout
                    android:layout_width="match_parent"
                    android:layout_height="44dp"
                    android:layout_marginTop="6dp"
                    android:orientation="horizontal">

                    <TextView
                        android:id="@+id/btnLeftCarSpeed"
                        android:layout_width="0dp"
                        android:layout_height="match_parent"
                        android:layout_marginEnd="8dp"
                        android:layout_weight="1"
                        android:background="@drawable/bg_pill_inactive"
                        android:clickable="true"
                        android:focusable="true"
                        android:gravity="center"
                        android:text="Car &amp; Speed"
                        android:textColor="#FFFFFF"
                        android:textSize="15sp"
                        android:textStyle="bold" />

                    <TextView
                        android:id="@+id/btnLeftComaps"
                        android:layout_width="0dp"
                        android:layout_height="match_parent"
                        android:layout_weight="1"
                        android:background="@drawable/bg_pill_inactive"
                        android:clickable="true"
                        android:focusable="true"
                        android:gravity="center"
                        android:text="CoMaps PiP"
                        android:textColor="#FFFFFF"
                        android:textSize="15sp"
                        android:textStyle="bold" />
                </LinearLayout>

                <View
                    android:layout_width="match_parent"
                    android:layout_height="0dp"
                    android:layout_weight="1" />

                <!-- Car Graphic Style -->
                <TextView
                    android:layout_width="wrap_content"
                    android:layout_height="wrap_content"
                    android:fontFamily="monospace"
                    android:text="CAR GRAPHIC"
                    android:textColor="#B3FFFFFF"
                    android:textSize="12sp" />

                <LinearLayout
                    android:layout_width="match_parent"
                    android:layout_height="44dp"
                    android:layout_marginTop="6dp"
                    android:orientation="horizontal">

                    <TextView
                        android:id="@+id/btnCarGeneric"
                        android:layout_width="0dp"
                        android:layout_height="match_parent"
                        android:layout_marginEnd="8dp"
                        android:layout_weight="1"
                        android:background="@drawable/bg_pill_inactive"
                        android:clickable="true"
                        android:focusable="true"
                        android:gravity="center"
                        android:text="Generic Car"
                        android:textColor="#FFFFFF"
                        android:textSize="15sp"
                        android:textStyle="bold" />

                    <TextView
                        android:id="@+id/btnCarFusion"
                        android:layout_width="0dp"
                        android:layout_height="match_parent"
                        android:layout_weight="1"
                        android:background="@drawable/bg_pill_inactive"
                        android:clickable="true"
                        android:focusable="true"
                        android:gravity="center"
                        android:text="Fusion"
                        android:textColor="#FFFFFF"
                        android:textSize="15sp"
                        android:textStyle="bold" />
                </LinearLayout>

                <View
                    android:layout_width="match_parent"
                    android:layout_height="0dp"
                    android:layout_weight="1" />

                <!-- Bottom Dock Icons -->
                <TextView
                    android:layout_width="wrap_content"
                    android:layout_height="wrap_content"
                    android:fontFamily="monospace"
                    android:text="BOTTOM DOCK ICONS"
                    android:textColor="#B3FFFFFF"
                    android:textSize="12sp" />

                <LinearLayout
                    android:id="@+id/btnOpenDockIcons"
                    android:layout_width="match_parent"
                    android:layout_height="46dp"
                    android:layout_marginTop="6dp"
                    android:background="@drawable/bg_pill_inactive"
                    android:clickable="true"
                    android:focusable="true"
                    android:gravity="center"
                    android:orientation="horizontal"
                    android:paddingHorizontal="16dp">

                    <ImageView
                        android:layout_width="20dp"
                        android:layout_height="20dp"
                        android:contentDescription="Dock Icons"
                        android:src="@drawable/ic_dock_apps" />

                    <TextView
                        android:layout_width="wrap_content"
                        android:layout_height="wrap_content"
                        android:layout_marginStart="10dp"
                        android:text="Change Dock Icons (Material Icons)"
                        android:textColor="#FFFFFF"
                        android:textSize="16sp"
                        android:textStyle="bold" />
                </LinearLayout>
            </LinearLayout>

            <!-- Right Settings Card -->
            <LinearLayout
                android:id="@+id/settingsRightCard"
                android:layout_width="0dp"
                android:layout_height="match_parent"
                android:layout_weight="1"
                android:background="@drawable/bg_settings_card"
                android:orientation="vertical"
                android:padding="20dp">

                <!-- Color Theme -->
                <TextView
                    android:layout_width="wrap_content"
                    android:layout_height="wrap_content"
                    android:fontFamily="monospace"
                    android:text="COLOR THEME"
                    android:textColor="#B3FFFFFF"
                    android:textSize="13sp" />

                <LinearLayout
                    android:layout_width="match_parent"
                    android:layout_height="54dp"
                    android:layout_marginTop="10dp"
                    android:orientation="horizontal">

                    <LinearLayout
                        android:id="@+id/btnTheme0"
                        android:layout_width="0dp"
                        android:layout_height="match_parent"
                        android:layout_marginEnd="8dp"
                        android:layout_weight="1"
                        android:background="@drawable/bg_pill_inactive"
                        android:clickable="true"
                        android:focusable="true"
                        android:gravity="center_vertical"
                        android:orientation="horizontal"
                        android:paddingHorizontal="14dp">

                        <View
                            android:id="@+id/dotTheme0"
                            android:layout_width="16dp"
                            android:layout_height="16dp" />

                        <TextView
                            android:id="@+id/txtTheme0"
                            android:layout_width="0dp"
                            android:layout_height="wrap_content"
                            android:layout_marginStart="10dp"
                            android:layout_weight="1"
                            android:ellipsize="end"
                            android:maxLines="1"
                            android:text="${xmlEscape(top4Themes[0].name)}"
                            android:textColor="#FFFFFF"
                            android:textSize="14sp"
                            android:textStyle="bold" />
                    </LinearLayout>

                    <LinearLayout
                        android:id="@+id/btnTheme1"
                        android:layout_width="0dp"
                        android:layout_height="match_parent"
                        android:layout_weight="1"
                        android:background="@drawable/bg_pill_inactive"
                        android:clickable="true"
                        android:focusable="true"
                        android:gravity="center_vertical"
                        android:orientation="horizontal"
                        android:paddingHorizontal="14dp">

                        <View
                            android:id="@+id/dotTheme1"
                            android:layout_width="16dp"
                            android:layout_height="16dp" />

                        <TextView
                            android:id="@+id/txtTheme1"
                            android:layout_width="0dp"
                            android:layout_height="wrap_content"
                            android:layout_marginStart="10dp"
                            android:layout_weight="1"
                            android:ellipsize="end"
                            android:maxLines="1"
                            android:text="${xmlEscape(top4Themes[1].name)}"
                            android:textColor="#FFFFFF"
                            android:textSize="14sp"
                            android:textStyle="bold" />
                    </LinearLayout>
                </LinearLayout>

                <LinearLayout
                    android:layout_width="match_parent"
                    android:layout_height="54dp"
                    android:layout_marginTop="10dp"
                    android:orientation="horizontal">

                    <LinearLayout
                        android:id="@+id/btnTheme2"
                        android:layout_width="0dp"
                        android:layout_height="match_parent"
                        android:layout_marginEnd="8dp"
                        android:layout_weight="1"
                        android:background="@drawable/bg_pill_inactive"
                        android:clickable="true"
                        android:focusable="true"
                        android:gravity="center_vertical"
                        android:orientation="horizontal"
                        android:paddingHorizontal="14dp">

                        <View
                            android:id="@+id/dotTheme2"
                            android:layout_width="16dp"
                            android:layout_height="16dp" />

                        <TextView
                            android:id="@+id/txtTheme2"
                            android:layout_width="0dp"
                            android:layout_height="wrap_content"
                            android:layout_marginStart="10dp"
                            android:layout_weight="1"
                            android:ellipsize="end"
                            android:maxLines="1"
                            android:text="${xmlEscape(top4Themes[2].name)}"
                            android:textColor="#FFFFFF"
                            android:textSize="14sp"
                            android:textStyle="bold" />
                    </LinearLayout>

                    <LinearLayout
                        android:id="@+id/btnTheme3"
                        android:layout_width="0dp"
                        android:layout_height="match_parent"
                        android:layout_weight="1"
                        android:background="@drawable/bg_pill_inactive"
                        android:clickable="true"
                        android:focusable="true"
                        android:gravity="center_vertical"
                        android:orientation="horizontal"
                        android:paddingHorizontal="14dp">

                        <View
                            android:id="@+id/dotTheme3"
                            android:layout_width="16dp"
                            android:layout_height="16dp" />

                        <TextView
                            android:id="@+id/txtTheme3"
                            android:layout_width="0dp"
                            android:layout_height="wrap_content"
                            android:layout_marginStart="10dp"
                            android:layout_weight="1"
                            android:ellipsize="end"
                            android:maxLines="1"
                            android:text="${xmlEscape(top4Themes[3].name)}"
                            android:textColor="#FFFFFF"
                            android:textSize="14sp"
                            android:textStyle="bold" />
                    </LinearLayout>
                </LinearLayout>

                <View
                    android:layout_width="match_parent"
                    android:layout_height="0dp"
                    android:layout_weight="1" />

                <!-- Divider -->
                <View
                    android:layout_width="match_parent"
                    android:layout_height="1dp"
                    android:layout_marginVertical="12dp"
                    android:background="#28FFFFFF" />

                <!-- GitHub OTA Update -->
                <LinearLayout
                    android:layout_width="match_parent"
                    android:layout_height="wrap_content"
                    android:gravity="center_vertical"
                    android:orientation="horizontal">

                    <TextView
                        android:layout_width="0dp"
                        android:layout_height="wrap_content"
                        android:layout_weight="1"
                        android:fontFamily="monospace"
                        android:text="GITHUB OTA UPDATE"
                        android:textColor="#B3FFFFFF"
                        android:textSize="13sp" />

                    <TextView
                        android:id="@+id/txtSettingsVersion"
                        android:layout_width="wrap_content"
                        android:layout_height="wrap_content"
                        android:fontFamily="monospace"
                        android:text="v1.0.0"
                        android:textColor="#CCFFFFFF"
                        android:textSize="13sp" />

                    <TextView
                        android:id="@+id/btnEditGithubRepo"
                        android:layout_width="wrap_content"
                        android:layout_height="wrap_content"
                        android:layout_marginStart="12dp"
                        android:clickable="true"
                        android:focusable="true"
                        android:paddingHorizontal="6dp"
                        android:paddingVertical="2dp"
                        android:text="Edit Repo"
                        android:textColor="#7DD3FC"
                        android:textSize="13sp"
                        android:textStyle="bold" />
                </LinearLayout>

                <TextView
                    android:id="@+id/txtSettingsRepo"
                    android:layout_width="match_parent"
                    android:layout_height="wrap_content"
                    android:layout_marginTop="4dp"
                    android:clickable="true"
                    android:ellipsize="end"
                    android:focusable="true"
                    android:maxLines="1"
                    android:text="Repo: Tap to set owner/repo"
                    android:textColor="#99FFFFFF"
                    android:textSize="12sp" />

                <TextView
                    android:id="@+id/btnCheckGithubUpdate"
                    android:layout_width="match_parent"
                    android:layout_height="52dp"
                    android:layout_marginTop="10dp"
                    android:background="@drawable/bg_pill_active"
                    android:clickable="true"
                    android:focusable="true"
                    android:gravity="center"
                    android:text="Check GitHub for Update"
                    android:textColor="#1E1B4B"
                    android:textSize="16sp"
                    android:textStyle="bold" />
            </LinearLayout>
        </LinearLayout>

        <!-- Compact Head-Unit Utilities Strip -->
        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="46dp"
            android:layout_marginTop="14dp"
            android:orientation="horizontal">

            <TextView
                android:id="@+id/btnPermNotif"
                android:layout_width="0dp"
                android:layout_height="match_parent"
                android:layout_marginEnd="10dp"
                android:layout_weight="1"
                android:background="@drawable/bg_pill_inactive"
                android:clickable="true"
                android:focusable="true"
                android:gravity="center"
                android:text="Media Access"
                android:textColor="#E6FFFFFF"
                android:textSize="14sp"
                android:textStyle="bold" />

            <TextView
                android:id="@+id/btnDefaultHome"
                android:layout_width="0dp"
                android:layout_height="match_parent"
                android:layout_marginEnd="10dp"
                android:layout_weight="1"
                android:background="@drawable/bg_pill_inactive"
                android:clickable="true"
                android:focusable="true"
                android:gravity="center"
                android:text="Default Home"
                android:textColor="#E6FFFFFF"
                android:textSize="14sp"
                android:textStyle="bold" />

            <TextView
                android:id="@+id/btnResetDock"
                android:layout_width="0dp"
                android:layout_height="match_parent"
                android:layout_marginEnd="10dp"
                android:layout_weight="1"
                android:background="@drawable/bg_pill_inactive"
                android:clickable="true"
                android:focusable="true"
                android:gravity="center"
                android:text="Reset Dock"
                android:textColor="#E6FFFFFF"
                android:textSize="14sp"
                android:textStyle="bold" />

            <TextView
                android:id="@+id/btnPipSetup"
                android:layout_width="0dp"
                android:layout_height="match_parent"
                android:layout_marginEnd="10dp"
                android:layout_weight="1"
                android:background="@drawable/bg_pill_inactive"
                android:clickable="true"
                android:focusable="true"
                android:gravity="center"
                android:text="Nav: In-Card"
                android:textColor="#E6FFFFFF"
                android:textSize="14sp"
                android:textStyle="bold" />

            <TextView
                android:id="@+id/btnSystemSettings"
                android:layout_width="0dp"
                android:layout_height="match_parent"
                android:layout_weight="1"
                android:background="@drawable/bg_pill_inactive"
                android:clickable="true"
                android:focusable="true"
                android:gravity="center"
                android:text="Car Settings"
                android:textColor="#E6FFFFFF"
                android:textSize="14sp"
                android:textStyle="bold" />
        </LinearLayout>
    </LinearLayout>

    <!-- Full-Screen Material Icons Picker Overlay (Matches Preview Layout) -->
    <LinearLayout
        android:id="@+id/materialIconPickerOverlay"
        android:layout_width="match_parent"
        android:layout_height="match_parent"
        android:background="${settingsOverlayBgHex}"
        android:clickable="true"
        android:focusable="true"
        android:orientation="vertical"
        android:padding="22dp"
        android:visibility="gone">

        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:gravity="center_vertical"
            android:orientation="horizontal">

            <ImageView
                android:layout_width="24dp"
                android:layout_height="24dp"
                android:contentDescription="Material Icons"
                android:src="@drawable/ic_dock_apps"
                android:tint="#7DD3FC" />

            <TextView
                android:id="@+id/txtIconPickerTitle"
                android:layout_width="0dp"
                android:layout_height="wrap_content"
                android:layout_marginStart="10dp"
                android:layout_weight="1"
                android:text="Material Icons — Dock Slot #1"
                android:textColor="#FFFFFF"
                android:textSize="20sp"
                android:textStyle="bold" />

            <TextView
                android:id="@+id/btnIconPickerUseApp"
                android:layout_width="wrap_content"
                android:layout_height="44dp"
                android:layout_marginEnd="10dp"
                android:background="@drawable/bg_pill_inactive"
                android:clickable="true"
                android:focusable="true"
                android:gravity="center"
                android:paddingHorizontal="18dp"
                android:text="Use App Icon"
                android:textColor="#FFFFFF"
                android:textSize="14sp"
                android:textStyle="bold" />

            <TextView
                android:id="@+id/btnCloseIconPicker"
                android:layout_width="wrap_content"
                android:layout_height="44dp"
                android:background="@drawable/bg_pill_active"
                android:clickable="true"
                android:focusable="true"
                android:gravity="center"
                android:paddingHorizontal="22dp"
                android:text="✕  Done"
                android:textColor="#1E1B4B"
                android:textSize="15sp"
                android:textStyle="bold" />
        </LinearLayout>

        <!-- 7-Slot Selector Strip -->
        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="68dp"
            android:layout_marginTop="14dp"
            android:orientation="horizontal">

${[0, 1, 2, 3, 4, 5, 6]
  .map(
    (idx) => `            <LinearLayout
                android:id="@+id/iconSlotTab${idx}"
                android:layout_width="0dp"
                android:layout_height="match_parent"${idx < 6 ? '\n                android:layout_marginEnd="8dp"' : ''}
                android:layout_weight="1"
                android:background="@drawable/bg_pill_inactive"
                android:clickable="true"
                android:focusable="true"
                android:gravity="center"
                android:orientation="vertical">

                <ImageView
                    android:id="@+id/iconSlotImg${idx}"
                    android:layout_width="28dp"
                    android:layout_height="28dp"
                    android:contentDescription="Dock Slot ${idx + 1}"
                    android:scaleType="fitCenter" />

                <TextView
                    android:id="@+id/iconSlotNum${idx}"
                    android:layout_width="wrap_content"
                    android:layout_height="wrap_content"
                    android:layout_marginTop="2dp"
                    android:fontFamily="monospace"
                    android:text="#${idx + 1}"
                    android:textColor="#E6FFFFFF"
                    android:textSize="12sp"
                    android:textStyle="bold" />
            </LinearLayout>`
  )
  .join('\n\n')}
        </LinearLayout>

        <!-- Material Icons Grid -->
        <androidx.recyclerview.widget.RecyclerView
            android:id="@+id/iconPickerRecycler"
            android:layout_width="match_parent"
            android:layout_height="0dp"
            android:layout_marginTop="12dp"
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
    {
      path: 'app/src/main/res/drawable/bg_map_overlay_btn.xml',
      content: `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android"
    android:shape="rectangle">
    <solid android:color="#C20F172A" />
    <stroke android:width="1dp" android:color="#66FFFFFF" />
    <corners android:radius="12dp" />
</shape>
`,
    },
    {
      path: 'app/src/main/res/drawable/bg_settings_card.xml',
      content: `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android"
    android:shape="rectangle">
    <solid android:color="${settingsCardAlphaHex}" />
    <stroke android:width="1dp" android:color="${settingsBorderAlphaHex}" />
    <corners android:radius="14dp" />
</shape>
`,
    },
    {
      path: 'app/src/main/res/drawable/bg_pill_active.xml',
      content: `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android"
    android:shape="rectangle">
    <solid android:color="#FFFFFF" />
    <corners android:radius="10dp" />
</shape>
`,
    },
    {
      path: 'app/src/main/res/drawable/bg_pill_inactive.xml',
      content: `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android"
    android:shape="rectangle">
    <solid android:color="#1EFFFFFF" />
    <stroke android:width="1dp" android:color="#2EFFFFFF" />
    <corners android:radius="10dp" />
</shape>
`,
    },
  ];

  const iconFill = palette.textPrimary;
  const playIconFill = palette.background;

  const materialDockDrawables: ZipFileEntry[] = MATERIAL_DOCK_ICONS.map(
    (ic) => ({
      path: `app/src/main/res/drawable/${getAndroidDrawableName(ic.key)}.xml`,
      content: vectorDrawableXml(ic.pathData, iconFill, 48),
    })
  );

  const drawables: ZipFileEntry[] = [
    ...shapeDrawables,
    ...materialDockDrawables,
    {
      path: 'app/src/main/res/drawable/ic_bt_connected.xml',
      content: `<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="48dp"
    android:height="48dp"
    android:viewportWidth="24"
    android:viewportHeight="24">
    <path
        android:fillColor="${iconFill}"
        android:pathData="M17.71,7.71L12,2h-1v7.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L11,14.41V22h1l5.71,-5.71L13.41,12L17.71,7.71zM13,5.83l1.88,1.88L13,9.59V5.83zM14.88,16.29L13,18.17v-3.76L14.88,16.29z" />
</vector>
`,
    },
    {
      path: 'app/src/main/res/drawable/ic_bt_disconnected.xml',
      content: `<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="48dp"
    android:height="48dp"
    android:viewportWidth="24"
    android:viewportHeight="24">
    <path
        android:fillColor="#BFFFFFFF"
        android:pathData="M13,5.83l1.88,1.88l-1.6,1.6l1.41,1.41l3.02,-3.02L12,2h-1v5.03l2,2V5.83zM5.41,4L4,5.41L10.59,12L5,17.59L6.41,19L11,14.41V22h1l4.29,-4.29l2.3,2.29L20,18.59L5.41,4zM13,18.17v-3.76l1.88,1.88L13,18.17z" />
</vector>
`,
    },
    {
      path: 'app/src/main/res/drawable/ic_media_prev.xml',
      content: vectorDrawableXml('M6,6h2v12H6zm3.5,6l8.5,6V6z', iconFill, 36),
    },
    {
      path: 'app/src/main/res/drawable/ic_media_next.xml',
      content: vectorDrawableXml(
        'M6,18l8.5,-6L6,6v12zM16,6v12h2V6h-2z',
        iconFill,
        36
      ),
    },
    {
      path: 'app/src/main/res/drawable/ic_media_pause.xml',
      content: vectorDrawableXml('M6,19h4V5H6v14zm8,-14v14h4V5h-4z', playIconFill, 36),
    },
    {
      path: 'app/src/main/res/drawable/ic_media_play.xml',
      content: vectorDrawableXml('M8,5v14l11,-7z', playIconFill, 36),
    },
  ];

  const readmeMd = `# ${cfg.appName} (UIS8581A / MCU ZA001 · 1280×720)

Custom automotive Android Home Launcher built to match your **1280×720 stock cobalt-violet 3-column glass layout** while adding:
- **Car & Speedometer / CoMaps PiP** inside the left hero card (choose between Generic Car and Fusion in Launcher Settings; tap for CoMaps split-window, long-press for full screen)
- **Shared Dynamic Bluetooth Music + NavRadio+ Card** on the right that automatically switches based on whichever audio source is playing
- **BT Connected Card** in the middle that launches your head unit's Bluetooth connection app
- **Built-in Launcher Options** inside the App Drawer (and pinnable to any bottom dock slot: toggle km/h vs mph, switch Classic vs Center Speed layout, switch left card mode, choose car graphic, check GitHub OTA updates)
- **7 Customizable Bottom Icon Dock Buttons** (tap to launch, **long-press any dock icon or any app in the App Drawer to pin to the bottom bar**)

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
      path: `app/src/main/java/${pkgPath}/LauncherPagerView.kt`,
      content: launcherPagerViewKt,
    },
    {
      path: `app/src/main/java/${pkgPath}/AudioVisualizerView.kt`,
      content: audioVisualizerViewKt,
    },
    {
      path: `app/src/main/java/${pkgPath}/Obd2Manager.kt`,
      content: obd2ManagerKt,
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
