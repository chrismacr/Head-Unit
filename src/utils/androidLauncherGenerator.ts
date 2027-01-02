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
export type CarGraphic = 'generic' | 'truck' | 'suv' | 'fusion';
export type CarColor =
  | 'default'
  | 'white'
  | 'silver'
  | 'grey'
  | 'black'
  | 'blue'
  | 'red'
  | 'green'
  | 'amber';
export type HomeLayout = 'classic' | 'center-speed';
export type MiddleCardMode = 'bt-status' | 'navradio-widget';

export interface CarColorPreset {
  id: CarColor;
  name: string;
  hex: string;
}

export const CAR_COLOR_PRESETS: CarColorPreset[] = [
  { id: 'default', name: 'Stock', hex: '#94A3B8' },
  { id: 'white', name: 'Pearl White', hex: '#F3F6FA' },
  { id: 'silver', name: 'Metallic Silver', hex: '#B4C0CF' },
  { id: 'grey', name: 'Graphite Grey', hex: '#525D6E' },
  { id: 'black', name: 'Jet Black', hex: '#181D27' },
  { id: 'blue', name: 'Cobalt Blue', hex: '#1E5EFF' },
  { id: 'red', name: 'Crimson Red', hex: '#D9232E' },
  { id: 'green', name: 'Emerald Green', hex: '#15803D' },
  { id: 'amber', name: 'Sunset Orange', hex: '#EA580C' },
];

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
  | 'tune'
  | 'spotify'
  | 'youtube'
  | 'yt_music'
  | 'google_maps'
  | 'waze'
  | 'android_auto'
  | 'carplay'
  | 'poweramp'
  | 'podcasts'
  | 'audiobook'
  | 'streaming'
  | 'sirius'
  | 'netflix'
  | 'plex'
  | 'chrome'
  | 'play_store'
  | 'files'
  | 'gallery'
  | 'whatsapp'
  | 'telegram'
  | 'contacts'
  | 'wifi'
  | 'usb'
  | 'parking';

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
    label: 'Speedometer',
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
  {
    key: 'spotify',
    label: 'Spotify',
    pathData:
      'M12,2C6.48,2 2,6.48 2,12s4.48,10 10,10s10,-4.48 10,-10S17.52,2 12,2zM6.6,9.2c3.2,-0.95 7.2,-0.75 10.6,1.05c0.45,0.24 0.62,0.8 0.38,1.25c-0.24,0.45 -0.8,0.62 -1.25,0.38c-2.95,-1.56 -6.45,-1.74 -9.21,-0.92c-0.49,0.15 -1.01,-0.13 -1.16,-0.62c-0.15,-0.49 0.13,-1.01 0.64,-1.14zM7.3,12.5c2.65,-0.75 5.95,-0.55 8.65,0.9c0.4,0.22 0.55,0.72 0.33,1.12c-0.22,0.4 -0.72,0.55 -1.12,0.33c-2.3,-1.24 -5.15,-1.42 -7.41,-0.78c-0.44,0.12 -0.9,-0.13 -1.02,-0.57c-0.12,-0.44 0.13,-0.88 0.57,-1.0zM8.1,15.6c2.1,-0.52 4.65,-0.35 6.75,0.78c0.35,0.19 0.48,0.63 0.29,0.98c-0.19,0.35 -0.63,0.48 -0.98,0.29c-1.75,-0.94 -3.9,-1.08 -5.7,-0.64c-0.39,0.1 -0.78,-0.14 -0.88,-0.53c-0.1,-0.39 0.14,-0.78 0.52,-0.88z',
  },
  {
    key: 'youtube',
    label: 'YouTube',
    pathData:
      'M21.58,7.19c-0.23,-0.86 -0.91,-1.54 -1.77,-1.77C18.25,5 12,5 12,5s-6.25,0 -7.81,0.42c-0.86,0.23 -1.54,0.91 -1.77,1.77C2,8.75 2,12 2,12s0,3.25 0.42,4.81c0.23,0.86 0.91,1.54 1.77,1.77C5.75,19 12,19 12,19s6.25,0 7.81,-0.42c0.86,-0.23 1.54,-0.91 1.77,-1.77C22,15.25 22,12 22,12s0,-3.25 -0.42,-4.81zM10,15V9l5.2,3L10,15z',
  },
  {
    key: 'yt_music',
    label: 'YT Music',
    pathData:
      'M12,2C6.48,2 2,6.48 2,12s4.48,10 10,10s10,-4.48 10,-10S17.52,2 12,2zM10,16.5v-9l6,4.5L10,16.5z',
  },
  {
    key: 'google_maps',
    label: 'Google Maps',
    pathData:
      'M12,2C8.13,2 5,5.13 5,9c0,5.25 7,13 7,13s7,-7.75 7,-13c0,-3.87 -3.13,-7 -7,-7zM12,11.5c-1.38,0 -2.5,-1.12 -2.5,-2.5s1.12,-2.5 2.5,-2.5s2.5,1.12 2.5,2.5S13.38,11.5 12,11.5z',
  },
  {
    key: 'waze',
    label: 'Waze',
    pathData:
      'M21.71,11.29l-9,-9c-0.39,-0.39 -1.02,-0.39 -1.41,0l-9,9c-0.39,0.39 -0.39,1.02 0,1.41l9,9c0.39,0.39 1.02,0.39 1.41,0l9,-9c0.39,-0.38 0.39,-1.01 0,-1.41zM14,14.5V12h-4v3H8v-4c0,-0.55 0.45,-1 1,-1h5V7.5l3.5,3.5L14,14.5z',
  },
  {
    key: 'android_auto',
    label: 'Android Auto',
    pathData:
      'M12,1C5.93,1 1,5.93 1,12s4.93,11 11,11s11,-4.93 11,-11S18.07,1 12,1zM15.57,17L12,15.42L8.43,17l-0.37,-0.37L12,7l3.95,9.63L15.57,17z',
  },
  {
    key: 'carplay',
    label: 'CarPlay',
    pathData:
      'M4,6h18V4H4c-1.1,0 -2,0.9 -2,2v11H0v3h14v-3H4V6zM23,8h-6c-0.55,0 -1,0.45 -1,1v10c0,0.55 0.45,1 1,1h6c0.55,0 1,-0.45 1,-1V9c0,-0.55 -0.45,-1 -1,-1zM22,17h-4v-7h4V17z',
  },
  {
    key: 'poweramp',
    label: 'Poweramp',
    pathData:
      'M11,21h-1l1,-7H7.5c-0.58,0 -0.57,-0.32 -0.38,-0.66c0.19,-0.34 0.05,-0.08 0.07,-0.12C8.48,10.94 10.42,7.54 13,3h1l-1,7h3.5c0.49,0 0.56,0.33 0.47,0.51l-0.07,0.15C12.96,17.55 11,21 11,21z',
  },
  {
    key: 'podcasts',
    label: 'Podcasts',
    pathData:
      'M12,1c-6.08,0 -11,4.92 -11,11c0,3.62 1.75,6.83 4.44,8.84l1.2,-1.6C4.43,17.59 3,14.96 3,12c0,-4.97 4.03,-9 9,-9s9,4.03 9,9c0,2.96 -1.43,5.59 -3.64,7.24l1.2,1.6C21.25,18.83 23,15.62 23,12C23,5.92 18.08,1 12,1zM12,5c-3.87,0 -7,3.13 -7,7c0,2.39 1.2,4.5 3.03,5.76l1.15,-1.65C7.86,15.2 7,13.7 7,12c0,-2.76 2.24,-5 5,-5s5,2.24 5,5c0,1.7 -0.86,3.2 -2.18,4.11l1.15,1.65C17.8,16.5 19,14.39 19,12C19,8.13 15.87,5 12,5zM12,9c-1.66,0 -3,1.34 -3,3c0,1.31 0.84,2.42 2,2.83V22h2v-7.17c1.16,-0.41 2,-1.52 2,-2.83C15,10.34 13.66,9 12,9z',
  },
  {
    key: 'audiobook',
    label: 'Audible',
    pathData:
      'M21,5c-1.11,-0.35 -2.33,-0.5 -3.5,-0.5c-1.95,0 -4.05,0.4 -5.5,1.5c-1.45,-1.1 -3.55,-1.5 -5.5,-1.5S2.45,4.9 1,6v14.65c0,0.25 0.25,0.5 0.5,0.5c0.1,0 0.15,-0.05 0.25,-0.05C3.1,20.45 5.05,20 6.5,20c1.95,0 4.05,0.4 5.5,1.5c1.35,-0.85 3.8,-1.5 5.5,-1.5c1.65,0 3.35,0.3 4.75,1.05c0.1,0.05 0.15,0.05 0.25,0.05c0.25,0 0.5,-0.25 0.5,-0.5V6C22.4,5.55 21.75,5.25 21,5zM21,18.5c-1.1,-0.35 -2.3,-0.5 -3.5,-0.5c-1.7,0 -4.15,0.65 -5.5,1.5V8c1.35,-0.85 3.8,-1.5 5.5,-1.5c1.2,0 2.4,0.15 3.5,0.5V18.5z',
  },
  {
    key: 'streaming',
    label: 'Stream / EQ',
    pathData:
      'M7,18h2V6H7v12zM11,22h2V2h-2v20zM3,14h2v-4H3v4zM15,18h2V6h-2v12zM19,10v4h2v-4h-2z',
  },
  {
    key: 'sirius',
    label: 'Live Radio',
    pathData:
      'M7.76,16.24l-1.41,1.41C4.78,16.1 4,14.05 4,12c0,-2.05 0.78,-4.1 2.34,-5.66l1.41,1.41C6.59,8.93 6,10.46 6,12S6.59,15.07 7.76,16.24zM12,10c-1.1,0 -2,0.9 -2,2s0.9,2 2,2s2,-0.9 2,-2S13.1,10 12,10zM16.24,16.24l1.41,1.41C19.22,16.1 20,14.05 20,12c0,-2.05 -0.78,-4.1 -2.34,-5.66l-1.41,1.41C17.41,8.93 18,10.46 18,12S17.41,15.07 16.24,16.24zM19.07,4.93l-1.41,1.41C19.1,7.79 20,9.79 20,12s-0.9,4.21 -2.34,5.66l1.41,1.41C20.88,17.26 22,14.76 22,12S20.88,6.74 19.07,4.93zM4.93,4.93C3.12,6.74 2,9.24 2,12s1.12,5.26 2.93,7.07l1.41,-1.41C4.9,16.21 4,14.21 4,12s0.9,-4.21 2.34,-5.66L4.93,4.93z',
  },
  {
    key: 'netflix',
    label: 'Netflix / TV',
    pathData:
      'M21,6h-7.59l3.29,-3.29L16,2l-4,4l-4,-4l-0.71,0.71L10.59,6H3c-1.1,0 -2,0.89 -2,2v12c0,1.1 0.9,2 2,2h18c1.1,0 2,-0.9 2,-2V8c0,-1.11 -0.9,-2 -2,-2zM21,20H3V8h18v12zM9,10v8l7,-4z',
  },
  {
    key: 'plex',
    label: 'Plex / Movies',
    pathData:
      'M18,3v2h-2V3H8v2H6V3H4v18h2v-2h2v2h8v-2h2v2h2V3H18zM8,17H6v-2h2V17zM8,13H6v-2h2V13zM8,9H6V7h2V9zM18,17h-2v-2h2V17zM18,13h-2v-2h2V13zM18,9h-2V7h2V9z',
  },
  {
    key: 'chrome',
    label: 'Chrome / Web',
    pathData:
      'M11.99,2C6.47,2 2,6.48 2,12s4.47,10 9.99,10C17.52,22 22,17.52 22,12S17.52,2 11.99,2zM18.92,8h-2.95c-0.32,-1.25 -0.78,-2.45 -1.38,-3.56C16.43,5.07 17.96,6.35 18.92,8zM12,4.04c0.83,1.2 1.48,2.53 1.91,3.96h-3.82C10.52,6.57 11.17,5.24 12,4.04zM4.26,14C4.1,13.36 4,12.69 4,12s0.1,-1.36 0.26,-2h3.38c-0.08,0.66 -0.14,1.32 -0.14,2s0.06,1.34 0.14,2H4.26zM5.08,16h2.95c0.32,1.25 0.78,2.45 1.38,3.56C7.57,18.93 6.04,17.66 5.08,16zM8.03,8H5.08c0.96,-1.66 2.49,-2.93 4.33,-3.56C8.81,5.55 8.35,6.75 8.03,8zM12,19.96c-0.83,-1.2 -1.48,-2.53 -1.91,-3.96h3.82C13.48,17.43 12.83,18.76 12,19.96zM14.34,14H9.66c-0.09,-0.66 -0.16,-1.32 -0.16,-2s0.07,-1.35 0.16,-2h4.68c0.09,0.65 0.16,1.32 0.16,2S14.43,13.34 14.34,14zM14.59,19.56c0.6,-1.11 1.06,-2.31 1.38,-3.56h2.95C17.96,17.65 16.43,18.93 14.59,19.56zM16.36,14c0.08,-0.66 0.14,-1.32 0.14,-2s-0.06,-1.34 -0.14,-2h3.38c0.16,0.64 0.26,1.31 0.26,2s-0.1,1.36 -0.26,2H16.36z',
  },
  {
    key: 'play_store',
    label: 'Play Store',
    pathData:
      'M16,6V4c0,-1.11 -0.89,-2 -2,-2h-4c-1.11,0 -2,0.89 -2,2v2H2v13c0,1.11 0.89,2 2,2h16c1.11,0 2,-0.89 2,-2V6H16zM10,4h4v2h-4V4zM9,18V9l7.5,4L9,18z',
  },
  {
    key: 'files',
    label: 'Files',
    pathData:
      'M10,4H4c-1.1,0 -1.99,0.9 -1.99,2L2,18c0,1.1 0.9,2 2,2h16c1.1,0 2,-0.9 2,-2V8c0,-1.1 -0.9,-2 -2,-2h-8l-2,-2z',
  },
  {
    key: 'gallery',
    label: 'Photos',
    pathData:
      'M22,16V4c0,-1.1 -0.9,-2 -2,-2H8c-1.1,0 -2,0.9 -2,2v12c0,1.1 0.9,2 2,2h12c1.1,0 2,-0.9 2,-2zM11,12l2.03,2.71L16,11l4,5H8L11,12zM2,6v14c0,1.1 0.9,2 2,2h14v-2H4V6H2z',
  },
  {
    key: 'whatsapp',
    label: 'WhatsApp',
    pathData:
      'M21,6h-2v9H6v2c0,0.55 0.45,1 1,1h11l4,4V7C22,6.45 21.55,6 21,6zM17,12V3c0,-0.55 -0.45,-1 -1,-1H3C2.45,2 2,2.45 2,3v14l4,-4h10C16.55,13 17,12.55 17,12z',
  },
  {
    key: 'telegram',
    label: 'Telegram',
    pathData: 'M2.01,21L23,12L2.01,3L2,10l15,2l-15,2z',
  },
  {
    key: 'contacts',
    label: 'Contacts',
    pathData:
      'M12,12c2.21,0 4,-1.79 4,-4s-1.79,-4 -4,-4s-4,1.79 -4,4S9.79,12 12,12zM12,14c-2.67,0 -8,1.34 -8,4v2h16v-2C20,15.34 14.67,14 12,14z',
  },
  {
    key: 'wifi',
    label: 'Wi-Fi',
    pathData:
      'M1,9l2,2c4.97,-4.97 13.03,-4.97 18,0l2,-2C16.93,2.93 7.08,2.93 1,9zM9,17l3,3l3,-3c-1.65,-1.66 -4.34,-1.66 -6,0zM5,13l2,2c2.76,-2.76 7.24,-2.76 10,0l2,-2C15.14,9.14 8.87,9.14 5,13z',
  },
  {
    key: 'usb',
    label: 'USB Media',
    pathData:
      'M15,7v4h1v2h-3V5h2l-3,-4l-3,4h2v8H8v-2.07c0.7,-0.37 1.2,-1.08 1.2,-1.93c0,-1.21 -0.99,-2.2 -2.2,-2.2S4.8,7.79 4.8,9c0,0.85 0.5,1.56 1.2,1.93V13c0,1.11 0.89,2 2,2h3v3.05c-0.71,0.37 -1.2,1.1 -1.2,1.95c0,1.22 0.99,2.2 2.2,2.2s2.2,-0.98 2.2,-2.2c0,-0.85 -0.49,-1.58 -1.2,-1.95V15h3c1.11,0 2,-0.89 2,-2v-2h1V7H15z',
  },
  {
    key: 'parking',
    label: 'Parking',
    pathData:
      'M13,3H6v18h4v-6h3c3.31,0 6,-2.69 6,-6S16.31,3 13,3zM13.2,11H10V7h3.2c1.1,0 2,0.9 2,2S14.3,11 13.2,11z',
  },
];

export interface DockSlotConfig {
  slotIndex: number;
  presetId: string;
  label: string;
  packageName: string;
  iconKey: DockIconKey;
  actionType: 'app' | 'comaps' | 'drawer' | 'launcher-settings' | 'phone' | 'bt-music';
}

export interface DockAppPreset {
  id: string;
  label: string;
  packageName: string;
  iconKey: DockIconKey;
  actionType: 'app' | 'comaps' | 'drawer' | 'launcher-settings' | 'phone' | 'bt-music';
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
    label: 'Bluetooth / BT Music (Stock)',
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
    id: 'phone-dialer',
    label: 'Phone Dialer & Book',
    packageName: '__PHONE_DIALER__',
    iconKey: 'phone',
    actionType: 'phone',
  },
  {
    id: 'bt-music-player',
    label: 'BT Music Player (Built-In)',
    packageName: '__BT_MUSIC__',
    iconKey: 'music',
    actionType: 'bt-music',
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
    label: 'Spotify',
    packageName: 'com.spotify.music',
    iconKey: 'spotify',
    actionType: 'app',
  },
  {
    id: 'poweramp',
    label: 'Poweramp',
    packageName: 'com.maxmpz.audioplayer',
    iconKey: 'poweramp',
    actionType: 'app',
  },
  {
    id: 'yt-music',
    label: 'YouTube Music',
    packageName: 'com.google.android.apps.youtube.music',
    iconKey: 'yt_music',
    actionType: 'app',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    packageName: 'com.google.android.youtube',
    iconKey: 'youtube',
    actionType: 'app',
  },
  {
    id: 'google-maps',
    label: 'Google Maps',
    packageName: 'com.google.android.apps.maps',
    iconKey: 'google_maps',
    actionType: 'app',
  },
  {
    id: 'waze',
    label: 'Waze Navigation',
    packageName: 'com.waze',
    iconKey: 'waze',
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
    id: 'netflix',
    label: 'Netflix',
    packageName: 'com.netflix.mediaclient',
    iconKey: 'netflix',
    actionType: 'app',
  },
  {
    id: 'chrome',
    label: 'Chrome Browser',
    packageName: 'com.android.chrome',
    iconKey: 'chrome',
    actionType: 'app',
  },
  {
    id: 'play-store',
    label: 'Google Play Store',
    packageName: 'com.android.vending',
    iconKey: 'play_store',
    actionType: 'app',
  },
  {
    id: 'files',
    label: 'File Manager',
    packageName: 'com.android.documentsui',
    iconKey: 'files',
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
  carColor?: CarColor;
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
    name: 'Stock Cobalt Violet',
    subtitle: 'Luminous blue-indigo-violet frosted glass theme',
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
          : s.actionType === 'phone'
          ? '__PHONE_DIALER__'
          : s.actionType === 'bt-music'
          ? '__BT_MUSIC__'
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
    <uses-permission android:name="android.permission.READ_CONTACTS" />
    <uses-permission android:name="android.permission.READ_CALL_LOG" />
    <uses-permission android:name="android.permission.CALL_PHONE" />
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
        <intent>
            <action android:name="android.intent.action.MAIN" />
            <category android:name="android.intent.category.LEANBACK_LAUNCHER" />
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

import android.app.Notification
import android.content.ComponentName
import android.content.Context
import android.content.pm.PackageManager
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Canvas
import android.graphics.drawable.BitmapDrawable
import android.graphics.drawable.Drawable
import android.media.AudioManager
import android.media.MediaMetadata
import android.media.session.MediaController
import android.media.session.MediaSessionManager
import android.media.session.PlaybackState
import android.net.Uri
import android.os.Build
import android.os.Handler
import android.os.Looper
import android.os.SystemClock
import android.provider.Settings
import android.service.notification.NotificationListenerService
import android.service.notification.StatusBarNotification
import android.view.KeyEvent

data class LiveMediaState(
    val title: String = "No Media Playing",
    val album: String = "",
    val artist: String = "Bluetooth Audio Ready",
    val sourcePackage: String = "",
    val isRadio: Boolean = false,
    val isPlaying: Boolean = false,
    val durationMs: Long = 0L,
    val positionMs: Long = 0L,
    val positionUpdatedAtElapsedMs: Long = 0L,
    val playbackSpeed: Float = 1f,
    val embeddedArtwork: Bitmap? = null
)

class MediaMonitorService : NotificationListenerService() {

    companion object {
        private const val CONFIGURED_RADIO_PKG = "${cfg.radioPackage}"

        @Volatile
        var currentState: LiveMediaState = LiveMediaState()
        @Volatile
        var currentBtState: LiveMediaState = LiveMediaState(
            title = "Not Playing",
            album = "",
            artist = "Bluetooth Audio Ready",
            sourcePackage = "",
            isRadio = false,
            isPlaying = false
        )
        private var listener: ((LiveMediaState) -> Unit)? = null
        private var activeController: MediaController? = null
        @Volatile
        private var instance: MediaMonitorService? = null
        @Volatile
        private var allControllers: List<MediaController> = emptyList()
        @Volatile
        private var preferBluetoothSource: Boolean = false
        @Volatile
        private var radioSuppressedUntilMs: Long = 0L
        @Volatile
        private var isConnected: Boolean = false
        @Volatile
        private var lastRebindAttemptMs: Long = 0L
        @Volatile
        private var lastComponentToggleMs: Long = 0L
        private val rebindHandler = Handler(Looper.getMainLooper())

        fun isNotificationAccessGranted(context: Context): Boolean {
            return try {
                val flat = Settings.Secure.getString(
                    context.contentResolver,
                    "enabled_notification_listeners"
                ) ?: return false
                val component = ComponentName(context, MediaMonitorService::class.java)
                flat.contains(component.flattenToString()) ||
                    flat.contains(component.flattenToShortString()) ||
                    flat.contains(context.packageName)
            } catch (_: Throwable) {
                false
            }
        }

        /**
         * Self-heals Android 10 head-unit NotificationListenerService disconnects after APK
         * updates or ACC sleep without requiring the user to manually toggle Notification Access.
         */
        fun ensureConnectedAndSynced(context: Context) {
            val appCtx = context.applicationContext
            if (!isNotificationAccessGranted(appCtx)) return

            val running = instance
            if (isConnected && running != null) {
                running.rebindSessionsIfNeeded()
                return
            }

            val now = SystemClock.elapsedRealtime()
            if (now - lastRebindAttemptMs < 3000L) return
            lastRebindAttemptMs = now

            val component = ComponentName(appCtx, MediaMonitorService::class.java)
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) {
                try {
                    requestRebind(component)
                } catch (_: Throwable) {
                }
            }

            // Fallback for stubborn OEM ROMs (UIS8581A/HCN) that ignore requestRebind after sleep/update:
            // briefly toggle component state so NotificationManagerService re-discovers & binds the service.
            rebindHandler.postDelayed({
                if (isConnected && instance != null) {
                    instance?.rebindSessionsIfNeeded()
                    return@postDelayed
                }
                if (!isNotificationAccessGranted(appCtx)) return@postDelayed
                val checkNow = SystemClock.elapsedRealtime()
                if (checkNow - lastComponentToggleMs < 15_000L) return@postDelayed
                lastComponentToggleMs = checkNow
                try {
                    val pm = appCtx.packageManager
                    pm.setComponentEnabledSetting(
                        component,
                        PackageManager.COMPONENT_ENABLED_STATE_DISABLED,
                        PackageManager.DONT_KILL_APP
                    )
                    pm.setComponentEnabledSetting(
                        component,
                        PackageManager.COMPONENT_ENABLED_STATE_ENABLED,
                        PackageManager.DONT_KILL_APP
                    )
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) {
                        requestRebind(component)
                    }
                } catch (_: Throwable) {
                }
            }, 1800L)
        }

        fun isRadioPackage(pkg: String): Boolean {
            return pkg == CONFIGURED_RADIO_PKG ||
                pkg == "com.navimods.radio" ||
                pkg == "com.navimods.radio.basic" ||
                pkg == "com.hcn.autoradio" ||
                pkg.contains("radio", ignoreCase = true)
        }

        fun isBtMusicPackage(pkg: String): Boolean {
            return !isRadioPackage(pkg) && (
                pkg.contains("bt", ignoreCase = true) ||
                    pkg.contains("bluetooth", ignoreCase = true) ||
                    pkg.contains("a2dp", ignoreCase = true) ||
                    pkg.contains("gocsdk", ignoreCase = true)
            )
        }

        fun setStateListener(cb: ((LiveMediaState) -> Unit)?) {
            listener = cb
            cb?.invoke(currentState)
        }

        private fun findPreferredBtController(controllers: List<MediaController>): MediaController? {
            return controllers.firstOrNull {
                isBtMusicPackage(it.packageName ?: "") &&
                    it.playbackState?.state == PlaybackState.STATE_PLAYING
            } ?: controllers.firstOrNull {
                isBtMusicPackage(it.packageName ?: "")
            } ?: controllers.firstOrNull {
                !isRadioPackage(it.packageName ?: "") &&
                    it.playbackState?.state == PlaybackState.STATE_PLAYING
            } ?: controllers.firstOrNull {
                !isRadioPackage(it.packageName ?: "")
            }
        }

        private fun pauseRadioSessionsOnly() {
            allControllers.forEach { ctrl ->
                val pkg = ctrl.packageName ?: ""
                if (isRadioPackage(pkg)) {
                    val st = ctrl.playbackState?.state
                    if (st != PlaybackState.STATE_PAUSED && st != PlaybackState.STATE_STOPPED) {
                        try {
                            ctrl.transportControls.pause()
                        } catch (_: Exception) {
                        }
                    }
                    // Also send stop() so NavRadio+ releases the hardware MCU FM tuner even if its PAUSE setting is off
                    if (st != PlaybackState.STATE_STOPPED) {
                        try {
                            ctrl.transportControls.stop()
                        } catch (_: Exception) {
                        }
                    }
                }
            }
        }

        fun clearBluetoothPreference() {
            preferBluetoothSource = false
            radioSuppressedUntilMs = 0L
        }

        fun selectBluetoothSource(context: Context) {
            preferBluetoothSource = true
            radioSuppressedUntilMs = SystemClock.elapsedRealtime() + 3500L
            instance?.refreshActiveSessions()
            pauseRadioSessionsOnly()
            val btCtrl = findPreferredBtController(allControllers)
            activeController = btCtrl
            if (btCtrl != null) {
                instance?.publishFromController(btCtrl)
            } else {
                currentState = currentBtState
                listener?.invoke(currentState)
            }
        }

        fun pauseRadioSessions(context: Context) {
            selectBluetoothSource(context)
        }

        /**
         * Attempts to switch between NavRadio+ and Bluetooth Music completely in the background
         * using active MediaSession controllers. Returns true if the target source already had
         * an active session and was resumed silently without opening any UI.
         */
        fun switchSourceInBackground(context: Context, toRadio: Boolean): Boolean {
            if (toRadio) {
                preferBluetoothSource = false
                radioSuppressedUntilMs = 0L
            } else {
                preferBluetoothSource = true
                radioSuppressedUntilMs = SystemClock.elapsedRealtime() + 2500L
            }
            instance?.refreshActiveSessions()
            val controllers = allControllers
            if (controllers.isEmpty()) return false

            // Pause any active session from the opposite source (even if reporting BUFFERING/NONE)
            controllers.forEach { ctrl ->
                val pkg = ctrl.packageName ?: ""
                if (isRadioPackage(pkg) != toRadio) {
                    val st = ctrl.playbackState?.state
                    if (st != PlaybackState.STATE_PAUSED && st != PlaybackState.STATE_STOPPED) {
                        try {
                            ctrl.transportControls.pause()
                        } catch (_: Exception) {
                        }
                    }
                }
            }

            val target = if (toRadio) {
                controllers.firstOrNull { isRadioPackage(it.packageName ?: "") }
            } else {
                findPreferredBtController(controllers)
            }

            if (target != null) {
                activeController = target
                try {
                    target.transportControls.play()
                } catch (_: Exception) {
                }
                instance?.publishFromController(target)
                return true
            }
            return false
        }

        fun hasActiveBtSession(): Boolean {
            instance?.refreshActiveSessions()
            return findPreferredBtController(allControllers) != null
        }

        fun sendMediaAction(context: Context, keyCode: Int): Boolean {
            val controller = activeController
            if (controller != null) {
                when (keyCode) {
                    KeyEvent.KEYCODE_MEDIA_PLAY_PAUSE -> {
                        if (currentState.isPlaying) controller.transportControls.pause()
                        else controller.transportControls.play()
                    }
                    KeyEvent.KEYCODE_MEDIA_PLAY -> controller.transportControls.play()
                    KeyEvent.KEYCODE_MEDIA_PAUSE -> controller.transportControls.pause()
                    KeyEvent.KEYCODE_MEDIA_NEXT -> controller.transportControls.skipToNext()
                    KeyEvent.KEYCODE_MEDIA_PREVIOUS -> controller.transportControls.skipToPrevious()
                }
                return true
            }
            val audioManager = context.getSystemService(Context.AUDIO_SERVICE) as AudioManager
            audioManager.dispatchMediaKeyEvent(KeyEvent(KeyEvent.ACTION_DOWN, keyCode))
            audioManager.dispatchMediaKeyEvent(KeyEvent(KeyEvent.ACTION_UP, keyCode))
            return false
        }

        /**
         * Sends transport actions strictly to Bluetooth / non-radio music, never to NavRadio+.
         * Returns true if an active BT MediaController handled the action, false if none existed yet.
         */
        fun sendBtMediaAction(context: Context, keyCode: Int): Boolean {
            preferBluetoothSource = true
            radioSuppressedUntilMs = SystemClock.elapsedRealtime() + 3500L
            instance?.refreshActiveSessions()
            pauseRadioSessionsOnly()
            val btController = findPreferredBtController(allControllers)
            if (btController != null) {
                activeController = btController
                when (keyCode) {
                    KeyEvent.KEYCODE_MEDIA_PLAY_PAUSE -> {
                        if (currentBtState.isPlaying) btController.transportControls.pause()
                        else btController.transportControls.play()
                    }
                    KeyEvent.KEYCODE_MEDIA_PLAY -> btController.transportControls.play()
                    KeyEvent.KEYCODE_MEDIA_PAUSE -> btController.transportControls.pause()
                    KeyEvent.KEYCODE_MEDIA_NEXT -> btController.transportControls.skipToNext()
                    KeyEvent.KEYCODE_MEDIA_PREVIOUS -> btController.transportControls.skipToPrevious()
                }
                instance?.publishFromController(btController)
                return true
            }
            val audioManager = context.getSystemService(Context.AUDIO_SERVICE) as AudioManager
            audioManager.dispatchMediaKeyEvent(KeyEvent(KeyEvent.ACTION_DOWN, keyCode))
            audioManager.dispatchMediaKeyEvent(KeyEvent(KeyEvent.ACTION_UP, keyCode))
            return false
        }

        fun seekTo(positionMs: Long) {
            val controller = activeController ?: return
            try {
                controller.transportControls.seekTo(positionMs.coerceAtLeast(0L))
            } catch (_: Throwable) {
            }
        }

        fun seekBtTo(positionMs: Long) {
            instance?.refreshActiveSessions()
            val btController = findPreferredBtController(allControllers) ?: return
            try {
                btController.transportControls.seekTo(positionMs.coerceAtLeast(0L))
            } catch (_: Throwable) {
            }
        }
    }

    private var sessionManager: MediaSessionManager? = null
    private val trackedCallbacks = mutableMapOf<MediaController, MediaController.Callback>()
    @Volatile
    private var lastRadioNotifLogo: Bitmap? = null
    @Volatile
    private var lastRadioNotifSig: String = ""
    @Volatile
    private var lastRadioNotifPostedAtMs: Long = 0L
    @Volatile
    private var lastRadioMetaSig: String = ""
    @Volatile
    private var lastRadioMetaChangedAtMs: Long = 0L
    @Volatile
    private var radioUsesMetadataArt: Boolean = false

    private val sessionsChangedListener =
        MediaSessionManager.OnActiveSessionsChangedListener { controllers ->
            attachAllControllers(controllers)
        }

    override fun onListenerConnected() {
        super.onListenerConnected()
        instance = this
        isConnected = true
        sessionManager = getSystemService(Context.MEDIA_SESSION_SERVICE) as MediaSessionManager
        try {
            activeNotifications?.forEach { sbn ->
                if (isRadioPackage(sbn.packageName ?: "")) {
                    lastRadioNotifLogo = extractBitmapFromNotification(sbn)
                    lastRadioNotifSig = extractNotificationSignature(sbn)
                    lastRadioNotifPostedAtMs = SystemClock.elapsedRealtime()
                }
            }
        } catch (_: Throwable) {
        }
        val component = ComponentName(this, MediaMonitorService::class.java)
        try {
            val controllers = sessionManager?.getActiveSessions(component)
            attachAllControllers(controllers)
            sessionManager?.addOnActiveSessionsChangedListener(sessionsChangedListener, component)
        } catch (_: SecurityException) {
        }
    }

    override fun onListenerDisconnected() {
        super.onListenerDisconnected()
        isConnected = false
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) {
            try {
                requestRebind(ComponentName(this, MediaMonitorService::class.java))
            } catch (_: Throwable) {
            }
        }
    }

    override fun onNotificationPosted(sbn: StatusBarNotification?) {
        super.onNotificationPosted(sbn)
        if (sbn == null) return
        val pkg = sbn.packageName ?: return
        if (!isRadioPackage(pkg)) return
        val bmp = extractBitmapFromNotification(sbn)
        val sig = extractNotificationSignature(sbn)
        // Always update (including clearing to null when a station has no logo)
        lastRadioNotifLogo = bmp
        lastRadioNotifSig = sig
        lastRadioNotifPostedAtMs = SystemClock.elapsedRealtime()
        val ctrl = activeController
        if (ctrl != null && isRadioPackage(ctrl.packageName ?: "")) {
            publishFromController(ctrl)
        } else if (currentState.isRadio && !radioUsesMetadataArt) {
            val currentSig = extractStationSignature(currentState.title, currentState.artist)
            val matches = sig.isEmpty() || currentSig.isEmpty() || sig == currentSig
            currentState = currentState.copy(embeddedArtwork = if (matches) bmp else null)
            listener?.invoke(currentState)
        }
    }

    override fun onNotificationRemoved(sbn: StatusBarNotification?) {
        super.onNotificationRemoved(sbn)
        if (sbn == null) return
        val pkg = sbn.packageName ?: return
        if (!isRadioPackage(pkg)) return
        lastRadioNotifLogo = null
        lastRadioNotifSig = ""
        lastRadioNotifPostedAtMs = 0L
        val ctrl = activeController
        if (ctrl != null && isRadioPackage(ctrl.packageName ?: "")) {
            publishFromController(ctrl)
        } else if (currentState.isRadio && !radioUsesMetadataArt) {
            currentState = currentState.copy(embeddedArtwork = null)
            listener?.invoke(currentState)
        }
    }

    private fun extractNotificationSignature(sbn: StatusBarNotification): String {
        val extras = sbn.notification?.extras ?: return ""
        val title = extras.getCharSequence(Notification.EXTRA_TITLE)?.toString()
        val text = extras.getCharSequence(Notification.EXTRA_TEXT)?.toString()
        val sub = extras.getCharSequence(Notification.EXTRA_SUB_TEXT)?.toString()
        val combinedSecond = listOfNotNull(text, sub).joinToString(" ")
        return extractStationSignature(title, combinedSecond)
    }

    private fun extractStationSignature(first: String?, second: String?): String {
        val combined = listOfNotNull(first, second).joinToString(" ")
        findFrequencyToken(combined)?.let { return it }
        val genericNames = setOf("fm radio", "am radio", "radio", "navradio", "navradio+", "no media playing")
        val cleanedFirst = first?.trim()?.lowercase().orEmpty()
        if (cleanedFirst.isNotEmpty() && cleanedFirst !in genericNames) return cleanedFirst
        val cleanedSecond = second?.trim()?.lowercase().orEmpty()
        if (cleanedSecond.isNotEmpty() && cleanedSecond !in genericNames) return cleanedSecond
        return ""
    }

    private fun findFrequencyToken(text: String): String? {
        if (text.isBlank()) return null
        val tokens = text.split(' ', '\\t', '\\n', '|', '-', '/', '(', ')', '[', ']')
        for (raw in tokens) {
            val cleaned = raw.lowercase()
                .removeSuffix("mhz")
                .removeSuffix("khz")
                .removeSuffix("fm")
                .removeSuffix("am")
                .replace(',', '.')
                .trim()
            val dotIdx = cleaned.indexOf('.')
            if (dotIdx in 2..3 && dotIdx == cleaned.lastIndexOf('.')) {
                val whole = cleaned.substring(0, dotIdx)
                val frac = cleaned.substring(dotIdx + 1)
                if (whole.all { it.isDigit() } && frac.length in 1..2 && frac.all { it.isDigit() }) {
                    return whole + "." + frac
                }
            }
        }
        return null
    }

    private fun drawableToBitmap(drawable: Drawable?): Bitmap? {
        if (drawable == null) return null
        if (drawable is BitmapDrawable && drawable.bitmap != null) {
            return drawable.bitmap
        }
        val w = drawable.intrinsicWidth.takeIf { it > 0 }?.coerceAtMost(512) ?: 256
        val h = drawable.intrinsicHeight.takeIf { it > 0 }?.coerceAtMost(512) ?: 256
        return try {
            val bmp = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888)
            val canvas = Canvas(bmp)
            drawable.setBounds(0, 0, canvas.width, canvas.height)
            drawable.draw(canvas)
            bmp
        } catch (_: Throwable) {
            null
        }
    }

    private fun extractBitmapFromNotification(sbn: StatusBarNotification): Bitmap? {
        val notif = sbn.notification ?: return null
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                val icon = notif.getLargeIcon()
                if (icon != null) {
                    val bmp = drawableToBitmap(icon.loadDrawable(this))
                    if (bmp != null) return bmp
                }
            }
        } catch (_: Throwable) {
        }
        return try {
            @Suppress("DEPRECATION")
            notif.largeIcon
        } catch (_: Throwable) {
            null
        }
    }

    private fun decodeUriBitmap(uriStr: String?): Bitmap? {
        if (uriStr.isNullOrBlank()) return null
        return try {
            val uri = Uri.parse(uriStr)
            val bounds = BitmapFactory.Options().apply { inJustDecodeBounds = true }
            if (uri.scheme == "file" && !uri.path.isNullOrBlank()) {
                BitmapFactory.decodeFile(uri.path, bounds)
                var sample = 1
                while (bounds.outWidth / sample > 512 || bounds.outHeight / sample > 512) {
                    sample *= 2
                }
                BitmapFactory.decodeFile(uri.path, BitmapFactory.Options().apply { inSampleSize = sample })
            } else {
                contentResolver.openInputStream(uri)?.use { stream ->
                    BitmapFactory.decodeStream(stream, null, bounds)
                }
                var sample = 1
                while (bounds.outWidth / sample > 512 || bounds.outHeight / sample > 512) {
                    sample *= 2
                }
                contentResolver.openInputStream(uri)?.use { stream ->
                    BitmapFactory.decodeStream(
                        stream,
                        null,
                        BitmapFactory.Options().apply { inSampleSize = sample }
                    )
                }
            }
        } catch (_: Throwable) {
            null
        }
    }

    override fun onDestroy() {
        super.onDestroy()
        isConnected = false
        if (instance === this) instance = null
        allControllers = emptyList()
        clearTrackedCallbacks()
        try {
            sessionManager?.removeOnActiveSessionsChangedListener(sessionsChangedListener)
        } catch (_: Throwable) {
        }
    }

    private fun rebindSessionsIfNeeded() {
        val mgr = sessionManager
            ?: (getSystemService(Context.MEDIA_SESSION_SERVICE) as? MediaSessionManager)?.also {
                sessionManager = it
            }
            ?: return
        val component = ComponentName(this, MediaMonitorService::class.java)
        try {
            val controllers = mgr.getActiveSessions(component) ?: emptyList()
            val currentPkgs = trackedCallbacks.keys.mapNotNull { it.packageName }.toSet()
            val nextPkgs = controllers.mapNotNull { it.packageName }.toSet()
            if (controllers.size != trackedCallbacks.size || currentPkgs != nextPkgs) {
                attachAllControllers(controllers)
            } else {
                allControllers = controllers
            }
            try {
                mgr.removeOnActiveSessionsChangedListener(sessionsChangedListener)
                mgr.addOnActiveSessionsChangedListener(sessionsChangedListener, component)
            } catch (_: Throwable) {
            }
        } catch (_: SecurityException) {
        } catch (_: Throwable) {
        }
    }

    private fun refreshActiveSessions() {
        val mgr = sessionManager ?: return
        val component = ComponentName(this, MediaMonitorService::class.java)
        try {
            val controllers = mgr.getActiveSessions(component)
            if (controllers != null) {
                allControllers = controllers
            }
        } catch (_: SecurityException) {
        }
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
        allControllers = controllers ?: emptyList()
        if (controllers.isNullOrEmpty()) return

        // Listen to every active session (NavRadio+ AND Bluetooth Music) so whichever starts
        // playing immediately takes over the shared right media card, while Bluetooth tracks
        // always stay isolated in currentBtState so Radio never bleeds into the BT Music Player.
        controllers.forEach { controller ->
            val cb = object : MediaController.Callback() {
                override fun onMetadataChanged(metadata: MediaMetadata?) {
                    val pkg = controller.packageName ?: ""
                    val radio = isRadioPackage(pkg)
                    if (!radio) {
                        currentBtState = buildStateFromController(controller)
                    }
                    if (radio && (preferBluetoothSource || SystemClock.elapsedRealtime() < radioSuppressedUntilMs)) {
                        return
                    }
                    if (controller == activeController ||
                        controller.playbackState?.state == PlaybackState.STATE_PLAYING
                    ) {
                        activeController = controller
                        publishFromController(controller)
                    } else if (!radio) {
                        listener?.invoke(currentState)
                    }
                }

                override fun onPlaybackStateChanged(state: PlaybackState?) {
                    val pkg = controller.packageName ?: ""
                    val radio = isRadioPackage(pkg)
                    if (!radio) {
                        currentBtState = buildStateFromController(controller)
                    }
                    if (state?.state == PlaybackState.STATE_PLAYING) {
                        if (radio && SystemClock.elapsedRealtime() < radioSuppressedUntilMs) {
                            return
                        }
                        if (radio) {
                            preferBluetoothSource = false
                        } else {
                            preferBluetoothSource = true
                        }
                        activeController = controller
                        publishFromController(controller)
                    } else if (controller == activeController) {
                        if (radio && preferBluetoothSource) {
                            return
                        }
                        val otherPlaying = trackedCallbacks.keys.firstOrNull {
                            it != controller &&
                                it.playbackState?.state == PlaybackState.STATE_PLAYING &&
                                !(isRadioPackage(it.packageName ?: "") &&
                                    SystemClock.elapsedRealtime() < radioSuppressedUntilMs)
                        }
                        if (otherPlaying != null) {
                            activeController = otherPlaying
                            publishFromController(otherPlaying)
                        } else {
                            publishFromController(controller)
                        }
                    } else if (!radio) {
                        listener?.invoke(currentState)
                    }
                }
            }
            controller.registerCallback(cb)
            trackedCallbacks[controller] = cb
        }

        val btCtrl = findPreferredBtController(controllers)
        if (btCtrl != null) {
            currentBtState = buildStateFromController(btCtrl)
        } else {
            currentBtState = currentBtState.copy(isPlaying = false)
        }

        val nowMs = SystemClock.elapsedRealtime()
        if (preferBluetoothSource) {
            val playingRadio = controllers.firstOrNull {
                isRadioPackage(it.packageName ?: "") &&
                    it.playbackState?.state == PlaybackState.STATE_PLAYING &&
                    nowMs >= radioSuppressedUntilMs
            }
            if (btCtrl != null) {
                activeController = btCtrl
                publishFromController(btCtrl)
            } else if (playingRadio != null) {
                preferBluetoothSource = false
                activeController = playingRadio
                publishFromController(playingRadio)
            } else {
                activeController = null
                currentState = currentBtState
                listener?.invoke(currentState)
            }
            return
        }

        activeController = controllers.firstOrNull {
            it.playbackState?.state == PlaybackState.STATE_PLAYING
        } ?: controllers.firstOrNull()

        publishFromController(activeController)
    }

    private fun buildStateFromController(controller: MediaController): LiveMediaState {
        val pkg = controller.packageName ?: ""
        val radio = isRadioPackage(pkg)
        val meta = controller.metadata
        val title = meta?.getString(MediaMetadata.METADATA_KEY_TITLE)
            ?: meta?.getString(MediaMetadata.METADATA_KEY_DISPLAY_TITLE)
            ?: if (radio) "FM Radio" else "Not Playing"
        val album = meta?.getString(MediaMetadata.METADATA_KEY_ALBUM)?.trim().orEmpty()
        val artist = meta?.getString(MediaMetadata.METADATA_KEY_ARTIST)
            ?: meta?.getString(MediaMetadata.METADATA_KEY_ALBUM_ARTIST)
            ?: meta?.getString(MediaMetadata.METADATA_KEY_DISPLAY_SUBTITLE)
            ?: if (radio) "NavRadio+" else "Bluetooth Audio Ready"
        val durationMs = (meta?.getLong(MediaMetadata.METADATA_KEY_DURATION) ?: 0L).coerceAtLeast(0L)
        val artUri = meta?.getString(MediaMetadata.METADATA_KEY_ALBUM_ART_URI)
            ?: meta?.getString(MediaMetadata.METADATA_KEY_ART_URI)
            ?: meta?.getString(MediaMetadata.METADATA_KEY_DISPLAY_ICON_URI)
        val metaArt = meta?.getBitmap(MediaMetadata.METADATA_KEY_ALBUM_ART)
            ?: meta?.getBitmap(MediaMetadata.METADATA_KEY_ART)
            ?: meta?.getBitmap(MediaMetadata.METADATA_KEY_DISPLAY_ICON)
            ?: decodeUriBitmap(artUri)
        val art = if (radio) {
            val stationSig = extractStationSignature(title, artist)
            if (stationSig.isNotEmpty() && stationSig != lastRadioMetaSig) {
                lastRadioMetaSig = stationSig
                lastRadioMetaChangedAtMs = SystemClock.elapsedRealtime()
                if (lastRadioNotifSig.isNotEmpty() && lastRadioNotifSig != stationSig) {
                    lastRadioNotifLogo = null
                }
            }
            if (metaArt != null) {
                radioUsesMetadataArt = true
                metaArt
            } else if (radioUsesMetadataArt) {
                // Radio app supplies logos via MediaMetadata; null means this station has no logo
                null
            } else {
                val notifLogo = lastRadioNotifLogo
                val notifMatches = when {
                    notifLogo == null -> false
                    lastRadioNotifSig.isNotEmpty() && stationSig.isNotEmpty() -> lastRadioNotifSig == stationSig
                    else -> lastRadioNotifPostedAtMs >= lastRadioMetaChangedAtMs - 150L
                }
                if (notifMatches) notifLogo else null
            }
        } else {
            metaArt
        }
        val pb = controller.playbackState
        val playing = pb?.state == PlaybackState.STATE_PLAYING
        val posMs = (pb?.position ?: 0L).coerceAtLeast(0L)
        val updatedAt = pb?.lastPositionUpdateTime?.takeIf { it > 0L } ?: SystemClock.elapsedRealtime()
        val speed = pb?.playbackSpeed?.takeIf { it > 0f } ?: 1f

        return LiveMediaState(
            title = title,
            album = album,
            artist = artist,
            sourcePackage = pkg,
            isRadio = radio,
            isPlaying = playing,
            durationMs = durationMs,
            positionMs = posMs,
            positionUpdatedAtElapsedMs = updatedAt,
            playbackSpeed = speed,
            embeddedArtwork = art
        )
    }

    private fun publishFromController(controller: MediaController?) {
        if (controller == null) return
        val next = buildStateFromController(controller)
        currentState = next
        if (!next.isRadio) {
            currentBtState = next
        }
        listener?.invoke(currentState)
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
        val isLarge = h > 100f * density
        val gap = (if (isLarge) 7f else 5f) * density
        val maxBarW = (if (isLarge) 18f else 11f) * density
        val totalGap = gap * (BAR_COUNT - 1)
        val barW = ((w - totalGap) / BAR_COUNT).coerceIn(3f * density, maxBarW)
        val totalW = barW * BAR_COUNT + totalGap
        var x = (w - totalW) / 2f
        val radius = barW / 2f
        val minBarH = ((if (isLarge) 8f else 4f) * density).coerceAtMost(h * 0.2f)

        for (i in 0 until BAR_COUNT) {
            val barH = (h * barLevels[i]).coerceIn(minBarH, h)
            barRect.set(x, h - barH, x + barW, h)
            canvas.drawRoundRect(barRect, radius, radius, barPaint)
            x += barW + gap
        }
    }
}
`;

  const phoneBookManagerKt = `package ${cfg.packageId}

import android.Manifest
import android.annotation.SuppressLint
import android.app.Activity
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.provider.CallLog
import android.provider.ContactsContract
import androidx.core.content.ContextCompat
import org.json.JSONArray
import org.json.JSONObject
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Date
import java.util.Locale

data class PhoneContact(
    val id: String,
    val name: String,
    val number: String,
    val normalized: String,
    val isCustom: Boolean = false
)

data class RecentCallEntry(
    val id: String,
    val name: String,
    val number: String,
    val type: Int,
    val timestamp: Long
)

object PhoneBookManager {
    private const val PREFS_NAME = "za001_launcher_prefs"
    private const val KEY_FAVORITES_JSON = "launcher_phone_favorites_json"
    private const val KEY_RECENTS_JSON = "launcher_phone_recents_json"

    const val TYPE_INCOMING = 1
    const val TYPE_OUTGOING = 2
    const val TYPE_MISSED = 3

    fun digitsOnly(raw: String): String {
        val sb = StringBuilder()
        for (ch in raw) {
            if (ch.isDigit()) sb.append(ch)
        }
        return sb.toString()
    }

    fun sanitizeDialable(raw: String): String {
        val sb = StringBuilder()
        for (ch in raw) {
            if (ch.isDigit() || ch == '+' || ch == '*' || ch == '#') {
                sb.append(ch)
            }
        }
        return sb.toString()
    }

    fun formatPhoneNumber(raw: String): String {
        val clean = sanitizeDialable(raw)
        if (clean.contains('*') || clean.contains('#')) return clean
        val digits = digitsOnly(clean)
        return when {
            digits.length == 10 ->
                "(\${digits.substring(0, 3)}) \${digits.substring(3, 6)}-\${digits.substring(6)}"
            digits.length == 11 && digits.startsWith("1") ->
                "+1 (\${digits.substring(1, 4)}) \${digits.substring(4, 7)}-\${digits.substring(7)}"
            digits.length == 7 ->
                "\${digits.substring(0, 3)}-\${digits.substring(3)}"
            clean.isNotEmpty() -> clean
            else -> raw.trim()
        }
    }

    fun initials(name: String): String {
        val parts = name.trim().split(' ').filter { it.isNotEmpty() }
        if (parts.isEmpty()) return "#"
        if (parts.size == 1) {
            val first = parts[0].firstOrNull { it.isLetterOrDigit() } ?: '#'
            return first.uppercaseChar().toString()
        }
        val a = parts.first().firstOrNull { it.isLetterOrDigit() } ?: '#'
        val b = parts.last().firstOrNull { it.isLetterOrDigit() } ?: return a.uppercaseChar().toString()
        return "\${a.uppercaseChar()}\${b.uppercaseChar()}"
    }

    private fun numbersMatch(a: String, b: String): Boolean {
        val da = digitsOnly(a)
        val db = digitsOnly(b)
        if (da.isEmpty() || db.isEmpty()) return sanitizeDialable(a) == sanitizeDialable(b)
        if (da == db) return true
        if (da.length >= 7 && db.length >= 7) {
            val tailA = if (da.length > 10) da.takeLast(10) else da
            val tailB = if (db.length > 10) db.takeLast(10) else db
            return tailA == tailB
        }
        return false
    }

    fun hasContactsPermission(context: Context): Boolean {
        return ContextCompat.checkSelfPermission(context, Manifest.permission.READ_CONTACTS) ==
            PackageManager.PERMISSION_GRANTED
    }

    fun hasCallLogPermission(context: Context): Boolean {
        return ContextCompat.checkSelfPermission(context, Manifest.permission.READ_CALL_LOG) ==
            PackageManager.PERMISSION_GRANTED
    }

    fun hasCallPhonePermission(context: Context): Boolean {
        return ContextCompat.checkSelfPermission(context, Manifest.permission.CALL_PHONE) ==
            PackageManager.PERMISSION_GRANTED
    }

    fun getFavorites(context: Context): List<PhoneContact> {
        val prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val raw = prefs.getString(KEY_FAVORITES_JSON, null) ?: return emptyList()
        val list = mutableListOf<PhoneContact>()
        try {
            val arr = JSONArray(raw)
            for (i in 0 until arr.length()) {
                val obj = arr.optJSONObject(i) ?: continue
                val name = obj.optString("name", "").trim()
                val number = obj.optString("number", "").trim()
                if (number.isNotEmpty()) {
                    val norm = digitsOnly(number).ifEmpty { sanitizeDialable(number) }
                    list.add(
                        PhoneContact(
                            id = "fav_\$norm",
                            name = name.ifEmpty { formatPhoneNumber(number) },
                            number = number,
                            normalized = norm,
                            isCustom = true
                        )
                    )
                }
            }
        } catch (_: Throwable) {
        }
        return list
    }

    private fun saveFavorites(context: Context, list: List<PhoneContact>) {
        val arr = JSONArray()
        for (c in list) {
            val obj = JSONObject()
            obj.put("name", c.name)
            obj.put("number", c.number)
            arr.put(obj)
        }
        context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
            .edit()
            .putString(KEY_FAVORITES_JSON, arr.toString())
            .apply()
    }

    fun isFavorite(context: Context, number: String): Boolean {
        return getFavorites(context).any { numbersMatch(it.number, number) }
    }

    fun addOrUpdateFavorite(context: Context, name: String, number: String) {
        val cleanNum = sanitizeDialable(number)
        if (cleanNum.isEmpty()) return
        val cleanName = name.trim().ifEmpty { formatPhoneNumber(cleanNum) }
        val current = getFavorites(context).toMutableList()
        val existingIdx = current.indexOfFirst { numbersMatch(it.number, cleanNum) }
        val norm = digitsOnly(cleanNum).ifEmpty { cleanNum }
        val item = PhoneContact("fav_\$norm", cleanName, cleanNum, norm, isCustom = true)
        if (existingIdx >= 0) {
            current[existingIdx] = item
        } else {
            current.add(0, item)
        }
        saveFavorites(context, current)
    }

    fun removeFavorite(context: Context, number: String) {
        val updated = getFavorites(context).filterNot { numbersMatch(it.number, number) }
        saveFavorites(context, updated)
    }

    fun toggleFavorite(context: Context, name: String, number: String): Boolean {
        return if (isFavorite(context, number)) {
            removeFavorite(context, number)
            false
        } else {
            addOrUpdateFavorite(context, name, number)
            true
        }
    }

    @SuppressLint("Range")
    fun loadContacts(context: Context): List<PhoneContact> {
        val merged = mutableListOf<PhoneContact>()
        val seenKeys = HashSet<String>()

        if (hasContactsPermission(context)) {
            try {
                val projection = arrayOf(
                    ContactsContract.CommonDataKinds.Phone._ID,
                    ContactsContract.CommonDataKinds.Phone.DISPLAY_NAME,
                    ContactsContract.CommonDataKinds.Phone.NUMBER
                )
                context.contentResolver.query(
                    ContactsContract.CommonDataKinds.Phone.CONTENT_URI,
                    projection,
                    null,
                    null,
                    ContactsContract.CommonDataKinds.Phone.DISPLAY_NAME + " ASC"
                )?.use { cursor ->
                    val idIdx = cursor.getColumnIndex(ContactsContract.CommonDataKinds.Phone._ID)
                    val nameIdx = cursor.getColumnIndex(ContactsContract.CommonDataKinds.Phone.DISPLAY_NAME)
                    val numIdx = cursor.getColumnIndex(ContactsContract.CommonDataKinds.Phone.NUMBER)
                    var count = 0
                    while (cursor.moveToNext() && count < 2000) {
                        val rawNum = if (numIdx >= 0) cursor.getString(numIdx) ?: "" else ""
                        val cleanNum = sanitizeDialable(rawNum)
                        if (cleanNum.isEmpty()) continue
                        val rawName = if (nameIdx >= 0) cursor.getString(nameIdx)?.trim() ?: "" else ""
                        val name = rawName.ifEmpty { formatPhoneNumber(cleanNum) }
                        val norm = digitsOnly(cleanNum).ifEmpty { cleanNum }
                        val dedupeKey = "\${name.lowercase()}|\$norm"
                        if (seenKeys.add(dedupeKey)) {
                            val idStr = if (idIdx >= 0) cursor.getString(idIdx) ?: "c_\$count" else "c_\$count"
                            merged.add(PhoneContact(idStr, name, cleanNum, norm, isCustom = false))
                            count++
                        }
                    }
                }
            } catch (_: Throwable) {
            }
        }

        // Merge custom saved favorites that aren't already in synced device contacts
        for (fav in getFavorites(context)) {
            val alreadyPresent = merged.any { numbersMatch(it.number, fav.number) }
            if (!alreadyPresent) {
                merged.add(fav)
            }
        }

        merged.sortBy { it.name.lowercase(Locale.getDefault()) }
        return merged
    }

    fun findContactByNumber(contacts: List<PhoneContact>, dialed: String): PhoneContact? {
        val d = digitsOnly(dialed)
        if (d.length < 3) return null
        val exact = contacts.firstOrNull { numbersMatch(it.number, dialed) }
        if (exact != null) return exact
        return contacts.firstOrNull { it.normalized.contains(d) }
    }

    fun recordOutgoingCall(context: Context, name: String?, number: String) {
        val cleanNum = sanitizeDialable(number)
        if (cleanNum.isEmpty()) return
        val prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val existing = loadLocalRecents(context).toMutableList()
        val entry = RecentCallEntry(
            id = "local_\${System.currentTimeMillis()}",
            name = name?.trim().orEmpty(),
            number = cleanNum,
            type = TYPE_OUTGOING,
            timestamp = System.currentTimeMillis()
        )
        existing.add(0, entry)
        val trimmed = existing.take(50)
        val arr = JSONArray()
        for (item in trimmed) {
            val obj = JSONObject()
            obj.put("id", item.id)
            obj.put("name", item.name)
            obj.put("number", item.number)
            obj.put("type", item.type)
            obj.put("timestamp", item.timestamp)
            arr.put(obj)
        }
        prefs.edit().putString(KEY_RECENTS_JSON, arr.toString()).apply()
    }

    private fun loadLocalRecents(context: Context): List<RecentCallEntry> {
        val prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val raw = prefs.getString(KEY_RECENTS_JSON, null) ?: return emptyList()
        val list = mutableListOf<RecentCallEntry>()
        try {
            val arr = JSONArray(raw)
            for (i in 0 until arr.length()) {
                val obj = arr.optJSONObject(i) ?: continue
                val num = obj.optString("number", "").trim()
                if (num.isNotEmpty()) {
                    list.add(
                        RecentCallEntry(
                            id = obj.optString("id", "local_\$i"),
                            name = obj.optString("name", ""),
                            number = num,
                            type = obj.optInt("type", TYPE_OUTGOING),
                            timestamp = obj.optLong("timestamp", 0L)
                        )
                    )
                }
            }
        } catch (_: Throwable) {
        }
        return list
    }

    @SuppressLint("MissingPermission")
    fun loadRecentCalls(context: Context, contacts: List<PhoneContact>): List<RecentCallEntry> {
        val combined = mutableListOf<RecentCallEntry>()

        if (hasCallLogPermission(context)) {
            try {
                val projection = arrayOf(
                    CallLog.Calls._ID,
                    CallLog.Calls.CACHED_NAME,
                    CallLog.Calls.NUMBER,
                    CallLog.Calls.TYPE,
                    CallLog.Calls.DATE
                )
                context.contentResolver.query(
                    CallLog.Calls.CONTENT_URI,
                    projection,
                    null,
                    null,
                    CallLog.Calls.DATE + " DESC"
                )?.use { cursor ->
                    val idIdx = cursor.getColumnIndex(CallLog.Calls._ID)
                    val nameIdx = cursor.getColumnIndex(CallLog.Calls.CACHED_NAME)
                    val numIdx = cursor.getColumnIndex(CallLog.Calls.NUMBER)
                    val typeIdx = cursor.getColumnIndex(CallLog.Calls.TYPE)
                    val dateIdx = cursor.getColumnIndex(CallLog.Calls.DATE)
                    var count = 0
                    while (cursor.moveToNext() && count < 60) {
                        val num = if (numIdx >= 0) cursor.getString(numIdx)?.trim() ?: "" else ""
                        if (num.isEmpty()) continue
                        val cachedName = if (nameIdx >= 0) cursor.getString(nameIdx)?.trim() ?: "" else ""
                        val callType = if (typeIdx >= 0) cursor.getInt(typeIdx) else TYPE_OUTGOING
                        val ts = if (dateIdx >= 0) cursor.getLong(dateIdx) else 0L
                        val idStr = if (idIdx >= 0) cursor.getString(idIdx) ?: "sys_\$count" else "sys_\$count"
                        val resolvedName = cachedName.ifEmpty {
                            findContactByNumber(contacts, num)?.name.orEmpty()
                        }
                        combined.add(RecentCallEntry(idStr, resolvedName, num, callType, ts))
                        count++
                    }
                }
            } catch (_: Throwable) {
            }
        }

        // Merge local launcher outgoing calls (deduplicating calls within 15 seconds of a system CallLog row)
        for (local in loadLocalRecents(context)) {
            val isDuplicate = combined.any { existing ->
                numbersMatch(existing.number, local.number) &&
                    kotlin.math.abs(existing.timestamp - local.timestamp) < 15_000L
            }
            if (!isDuplicate) {
                val resolvedName = local.name.ifEmpty {
                    findContactByNumber(contacts, local.number)?.name.orEmpty()
                }
                combined.add(local.copy(name = resolvedName))
            }
        }

        combined.sortByDescending { it.timestamp }
        return combined.take(60)
    }

    fun formatRelativeTime(timestampMs: Long): String {
        if (timestampMs <= 0L) return ""
        val now = System.currentTimeMillis()
        val diffMin = ((now - timestampMs) / 60_000L).coerceAtLeast(0L)
        if (diffMin < 1L) return "Just now"
        if (diffMin < 60L) return "\${diffMin}m ago"

        val calNow = Calendar.getInstance()
        val calThen = Calendar.getInstance().apply { timeInMillis = timestampMs }
        val sameYear = calNow.get(Calendar.YEAR) == calThen.get(Calendar.YEAR)
        val dayDiff = calNow.get(Calendar.DAY_OF_YEAR) - calThen.get(Calendar.DAY_OF_YEAR)
        val date = Date(timestampMs)
        return when {
            sameYear && dayDiff == 0 ->
                "Today " + SimpleDateFormat("h:mm a", Locale.getDefault()).format(date)
            sameYear && dayDiff == 1 ->
                "Yesterday"
            else ->
                SimpleDateFormat("MMM d", Locale.getDefault()).format(date)
        }
    }

    @SuppressLint("MissingPermission")
    fun placeCall(
        activity: Activity,
        number: String,
        displayName: String?,
        fallbackOpenBt: () -> Unit
    ): Boolean {
        val clean = sanitizeDialable(number)
        if (clean.isEmpty()) return false

        recordOutgoingCall(activity, displayName, clean)
        val uri = Uri.fromParts("tel", clean, null)

        if (hasCallPhonePermission(activity)) {
            try {
                val callIntent = Intent(Intent.ACTION_CALL, uri).apply {
                    addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                }
                activity.startActivity(callIntent)
                return true
            } catch (_: Throwable) {
            }
        }

        try {
            val dialIntent = Intent(Intent.ACTION_DIAL, uri).apply {
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            }
            activity.startActivity(dialIntent)
            return true
        } catch (_: Throwable) {
        }

        fallbackOpenBt()
        return true
    }
}
`;

  const compassDialViewKt = `package ${cfg.packageId}

import android.content.Context
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.Path
import android.graphics.Typeface
import android.util.AttributeSet
import android.view.View
import kotlin.math.abs
import kotlin.math.cos
import kotlin.math.min
import kotlin.math.sin

class CompassDialView @JvmOverloads constructor(
    context: Context,
    attrs: AttributeSet? = null,
    defStyleAttr: Int = 0
) : View(context, attrs, defStyleAttr) {

    private var currentBearing = 0f
    private var targetBearing = 0f
    private var hasFix = false
    private var accentColor = Color.parseColor("${palette.accent}")

    private val ringPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        style = Paint.Style.STROKE
        color = Color.argb(64, 255, 255, 255)
    }
    private val innerFillPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        style = Paint.Style.FILL
        color = Color.argb(38, 255, 255, 255)
    }
    private val majorTickPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        style = Paint.Style.STROKE
        strokeCap = Paint.Cap.ROUND
        color = Color.argb(190, 255, 255, 255)
    }
    private val minorTickPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        style = Paint.Style.STROKE
        strokeCap = Paint.Cap.ROUND
        color = Color.argb(72, 255, 255, 255)
    }
    private val cardinalPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        textAlign = Paint.Align.CENTER
        typeface = Typeface.create(Typeface.DEFAULT, Typeface.BOLD)
    }
    private val northNeedlePaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        style = Paint.Style.FILL
        color = Color.parseColor("#F87171")
    }
    private val southNeedlePaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        style = Paint.Style.FILL
        color = Color.argb(195, 255, 255, 255)
    }
    private val pivotPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        style = Paint.Style.FILL
        color = Color.WHITE
    }
    private val pivotRingPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        style = Paint.Style.STROKE
        color = accentColor
    }
    private val needlePath = Path()

    fun setBearing(deg: Float, gpsFix: Boolean) {
        val norm = ((deg % 360f) + 360f) % 360f
        targetBearing = norm
        hasFix = gpsFix
        postInvalidateOnAnimation()
    }

    fun setAccentColor(color: Int) {
        accentColor = color
        pivotRingPaint.color = color
        invalidate()
    }

    override fun onDraw(canvas: Canvas) {
        super.onDraw(canvas)
        val w = width.toFloat()
        val h = height.toFloat()
        if (w <= 0f || h <= 0f) return

        val density = resources.displayMetrics.density
        val cx = w * 0.5f
        val cy = h * 0.5f
        val radius = min(w, h) * 0.46f

        // Smooth shortest-angle interpolation toward targetBearing
        var diff = ((targetBearing - currentBearing + 540f) % 360f) - 180f
        if (abs(diff) > 0.35f) {
            currentBearing = ((currentBearing + diff * 0.22f) % 360f + 360f) % 360f
            postInvalidateOnAnimation()
        } else {
            currentBearing = targetBearing
        }

        ringPaint.strokeWidth = 1.6f * density
        majorTickPaint.strokeWidth = 2.0f * density
        minorTickPaint.strokeWidth = 1.1f * density
        pivotRingPaint.strokeWidth = 2.2f * density

        canvas.drawCircle(cx, cy, radius, innerFillPaint)
        canvas.drawCircle(cx, cy, radius, ringPaint)

        // 36 tick marks around the perimeter
        for (i in 0 until 36) {
            val angleRad = Math.toRadians((i * 10 - 90).toDouble())
            val isCardinal = i % 9 == 0
            val isIntercardinal = i % 9 != 0 && i % 4.5 == 0.0
            val tickLen = when {
                isCardinal -> radius * 0.14f
                isIntercardinal -> radius * 0.10f
                else -> radius * 0.06f
            }
            val outer = radius - 3f * density
            val inner = outer - tickLen
            val cosA = cos(angleRad).toFloat()
            val sinA = sin(angleRad).toFloat()
            canvas.drawLine(
                cx + inner * cosA,
                cy + inner * sinA,
                cx + outer * cosA,
                cy + outer * sinA,
                if (isCardinal) majorTickPaint else minorTickPaint
            )
        }

        // Cardinal letters
        cardinalPaint.textSize = (radius * 0.24f).coerceAtLeast(10f * density)
        val fm = cardinalPaint.fontMetrics
        val textCenterOffset = -(fm.ascent + fm.descent) * 0.5f
        val labelRadius = radius * 0.69f
        val cardinals = arrayOf("N" to -90.0, "E" to 0.0, "S" to 90.0, "W" to 180.0)
        for ((lbl, deg) in cardinals) {
            cardinalPaint.color = if (lbl == "N") Color.parseColor("#F87171") else Color.argb(225, 255, 255, 255)
            val rad = Math.toRadians(deg)
            val lx = cx + labelRadius * cos(rad).toFloat()
            val ly = cy + labelRadius * sin(rad).toFloat() + textCenterOffset
            canvas.drawText(lbl, lx, ly, cardinalPaint)
        }

        // Rotating heading needle
        canvas.save()
        canvas.rotate(currentBearing, cx, cy)
        val needleHalfW = radius * 0.12f
        val northTip = cy - radius * 0.54f
        val southTip = cy + radius * 0.44f

        needlePath.reset()
        needlePath.moveTo(cx, northTip)
        needlePath.lineTo(cx - needleHalfW, cy)
        needlePath.lineTo(cx + needleHalfW, cy)
        needlePath.close()
        northNeedlePaint.alpha = if (hasFix) 255 else 155
        canvas.drawPath(needlePath, northNeedlePaint)

        needlePath.reset()
        needlePath.moveTo(cx, southTip)
        needlePath.lineTo(cx - needleHalfW, cy)
        needlePath.lineTo(cx + needleHalfW, cy)
        needlePath.close()
        southNeedlePaint.alpha = if (hasFix) 210 else 115
        canvas.drawPath(needlePath, southNeedlePaint)
        canvas.restore()

        // Center pivot
        canvas.drawCircle(cx, cy, radius * 0.10f, pivotPaint)
        canvas.drawCircle(cx, cy, radius * 0.13f, pivotRingPaint)
    }
}
`;

  const weatherServiceKt = `package ${cfg.packageId}

import android.content.Context
import android.location.Geocoder
import android.location.Location
import org.json.JSONArray
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL
import java.util.Locale
import kotlin.math.roundToInt

data class HourlyForecastSlot(
    val timeLabel: String,
    val weatherCode: Int,
    val tempC: Double,
    val precipChance: Int
)

data class WeatherSnapshot(
    val temperatureC: Double,
    val feelsLikeC: Double,
    val highC: Double,
    val lowC: Double,
    val weatherCode: Int,
    val humidityPct: Int,
    val windKmh: Double,
    val locationLabel: String,
    val latitude: Double,
    val longitude: Double,
    val fetchedAtMs: Long,
    val hourly: List<HourlyForecastSlot>
)

object WeatherService {
    private const val PREFS_NAME = "za001_launcher_prefs"
    private const val KEY_WEATHER_CACHE = "launcher_weather_cache_json"

    fun loadCached(context: Context): WeatherSnapshot? {
        val raw = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
            .getString(KEY_WEATHER_CACHE, null) ?: return null
        return try {
            val obj = JSONObject(raw)
            val hourlyArr = obj.optJSONArray("hourly") ?: JSONArray()
            val hourly = mutableListOf<HourlyForecastSlot>()
            for (i in 0 until hourlyArr.length()) {
                val h = hourlyArr.optJSONObject(i) ?: continue
                hourly.add(
                    HourlyForecastSlot(
                        timeLabel = h.optString("timeLabel", "--"),
                        weatherCode = h.optInt("weatherCode", 0),
                        tempC = h.optDouble("tempC", 20.0),
                        precipChance = h.optInt("precipChance", 0)
                    )
                )
            }
            WeatherSnapshot(
                temperatureC = obj.optDouble("temperatureC", 20.0),
                feelsLikeC = obj.optDouble("feelsLikeC", 20.0),
                highC = obj.optDouble("highC", 22.0),
                lowC = obj.optDouble("lowC", 14.0),
                weatherCode = obj.optInt("weatherCode", 0),
                humidityPct = obj.optInt("humidityPct", 50),
                windKmh = obj.optDouble("windKmh", 0.0),
                locationLabel = obj.optString("locationLabel", "Local Weather"),
                latitude = obj.optDouble("latitude", 0.0),
                longitude = obj.optDouble("longitude", 0.0),
                fetchedAtMs = obj.optLong("fetchedAtMs", 0L),
                hourly = hourly
            )
        } catch (_: Throwable) {
            null
        }
    }

    fun saveCached(context: Context, snapshot: WeatherSnapshot) {
        try {
            val hourlyArr = JSONArray()
            for (slot in snapshot.hourly) {
                val h = JSONObject()
                h.put("timeLabel", slot.timeLabel)
                h.put("weatherCode", slot.weatherCode)
                h.put("tempC", slot.tempC)
                h.put("precipChance", slot.precipChance)
                hourlyArr.put(h)
            }
            val obj = JSONObject().apply {
                put("temperatureC", snapshot.temperatureC)
                put("feelsLikeC", snapshot.feelsLikeC)
                put("highC", snapshot.highC)
                put("lowC", snapshot.lowC)
                put("weatherCode", snapshot.weatherCode)
                put("humidityPct", snapshot.humidityPct)
                put("windKmh", snapshot.windKmh)
                put("locationLabel", snapshot.locationLabel)
                put("latitude", snapshot.latitude)
                put("longitude", snapshot.longitude)
                put("fetchedAtMs", snapshot.fetchedAtMs)
                put("hourly", hourlyArr)
            }
            context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
                .edit()
                .putString(KEY_WEATHER_CACHE, obj.toString())
                .apply()
        } catch (_: Throwable) {
        }
    }

    fun distanceKm(lat1: Double, lon1: Double, lat2: Double, lon2: Double): Double {
        val results = FloatArray(1)
        return try {
            Location.distanceBetween(lat1, lon1, lat2, lon2, results)
            results[0].toDouble() / 1000.0
        } catch (_: Throwable) {
            0.0
        }
    }

    private fun resolveLocalityName(context: Context, lat: Double, lon: Double, fallback: String?): String {
        try {
            @Suppress("DEPRECATION")
            val results = Geocoder(context, Locale.getDefault()).getFromLocation(lat, lon, 1)
            val addr = results?.firstOrNull()
            if (addr != null) {
                val city = addr.locality?.trim()?.takeIf { it.isNotEmpty() }
                    ?: addr.subAdminArea?.trim()?.takeIf { it.isNotEmpty() }
                    ?: addr.adminArea?.trim()?.takeIf { it.isNotEmpty() }
                if (city != null) return city
            }
        } catch (_: Throwable) {
        }
        return fallback?.takeIf { it.isNotBlank() }
            ?: String.format(Locale.US, "%.2f, %.2f", lat, lon)
    }

    private fun formatIsoHourLabel(isoTime: String): String {
        val tIdx = isoTime.indexOf('T')
        if (tIdx < 0 || isoTime.length < tIdx + 3) return "--"
        val hour24 = isoTime.substring(tIdx + 1, tIdx + 3).toIntOrNull() ?: return "--"
        val suffix = if (hour24 >= 12) "PM" else "AM"
        val hour12 = when {
            hour24 == 0 -> 12
            hour24 > 12 -> hour24 - 12
            else -> hour24
        }
        return "\$hour12 \$suffix"
    }

    fun fetchLive(context: Context, lat: Double, lon: Double): WeatherSnapshot? {
        val endpoint = String.format(
            Locale.US,
            "https://api.open-meteo.com/v1/forecast?latitude=%.4f&longitude=%.4f" +
                "&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m" +
                "&hourly=temperature_2m,weather_code,precipitation_probability" +
                "&daily=temperature_2m_max,temperature_2m_min" +
                "&forecast_days=2&timezone=auto",
            lat,
            lon
        )
        var conn: HttpURLConnection? = null
        return try {
            conn = (URL(endpoint).openConnection() as HttpURLConnection).apply {
                connectTimeout = 8000
                readTimeout = 8000
                requestMethod = "GET"
                setRequestProperty("User-Agent", "ZA001CarLauncher/1.0 (Android)")
            }
            if (conn.responseCode !in 200..299) return null
            val body = conn.inputStream.bufferedReader().use { it.readText() }
            val root = JSONObject(body)
            val current = root.optJSONObject("current") ?: return null
            val currentTemp = current.optDouble("temperature_2m", Double.NaN)
            if (currentTemp.isNaN()) return null

            val feelsLike = current.optDouble("apparent_temperature", currentTemp)
            val humidity = current.optInt("relative_humidity_2m", 0)
            val weatherCode = current.optInt("weather_code", 0)
            val windKmh = current.optDouble("wind_speed_10m", 0.0)
            val currentIso = current.optString("time", "")

            val daily = root.optJSONObject("daily")
            val highC = daily?.optJSONArray("temperature_2m_max")?.optDouble(0, currentTemp) ?: currentTemp
            val lowC = daily?.optJSONArray("temperature_2m_min")?.optDouble(0, currentTemp) ?: currentTemp

            val hourlyObj = root.optJSONObject("hourly")
            val times = hourlyObj?.optJSONArray("time")
            val temps = hourlyObj?.optJSONArray("temperature_2m")
            val codes = hourlyObj?.optJSONArray("weather_code")
            val precips = hourlyObj?.optJSONArray("precipitation_probability")

            val slots = mutableListOf<HourlyForecastSlot>()
            if (times != null && temps != null && codes != null) {
                var startIdx = 0
                if (currentIso.length >= 13) {
                    val curPrefix = currentIso.substring(0, 13)
                    for (i in 0 until times.length()) {
                        val t = times.optString(i, "")
                        if (t.length >= 13 && t.substring(0, 13) > curPrefix) {
                            startIdx = i
                            break
                        }
                    }
                }
                val offsets = intArrayOf(1, 4, 7, 10)
                for (offset in offsets) {
                    val idx = startIdx + offset
                    if (idx < times.length() && idx < temps.length() && idx < codes.length()) {
                        slots.add(
                            HourlyForecastSlot(
                                timeLabel = formatIsoHourLabel(times.optString(idx, "")),
                                weatherCode = codes.optInt(idx, weatherCode),
                                tempC = temps.optDouble(idx, currentTemp),
                                precipChance = precips?.optInt(idx, 0) ?: 0
                            )
                        )
                    }
                }
            }

            val cachedPrev = loadCached(context)
            val locationLabel = resolveLocalityName(context, lat, lon, cachedPrev?.locationLabel)

            val snap = WeatherSnapshot(
                temperatureC = currentTemp,
                feelsLikeC = feelsLike,
                highC = highC,
                lowC = lowC,
                weatherCode = weatherCode,
                humidityPct = humidity,
                windKmh = windKmh,
                locationLabel = locationLabel,
                latitude = lat,
                longitude = lon,
                fetchedAtMs = System.currentTimeMillis(),
                hourly = slots
            )
            saveCached(context, snap)
            snap
        } catch (_: Throwable) {
            null
        } finally {
            try { conn?.disconnect() } catch (_: Throwable) {}
        }
    }

    fun conditionLabel(code: Int): String = when (code) {
        0 -> "Clear Sky"
        1 -> "Mostly Clear"
        2 -> "Partly Cloudy"
        3 -> "Overcast"
        45, 48 -> "Fog"
        51, 53, 55 -> "Drizzle"
        56, 57 -> "Freezing Drizzle"
        61, 63, 65 -> "Rain"
        66, 67 -> "Freezing Rain"
        71, 73, 75, 77 -> "Snow"
        80, 81, 82 -> "Rain Showers"
        85, 86 -> "Snow Showers"
        95, 96, 99 -> "Thunderstorm"
        else -> "Cloudy"
    }

    fun iconResForCode(code: Int): Int = when (code) {
        0, 1 -> R.drawable.ic_weather_sun
        2 -> R.drawable.ic_weather_partly_cloudy
        3 -> R.drawable.ic_weather_cloudy
        45, 48 -> R.drawable.ic_weather_fog
        51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82 -> R.drawable.ic_weather_rain
        71, 73, 75, 77, 85, 86 -> R.drawable.ic_weather_snow
        95, 96, 99 -> R.drawable.ic_weather_storm
        else -> R.drawable.ic_weather_cloudy
    }

    fun formatTemp(tempC: Double, useFahrenheit: Boolean): String {
        val v = if (useFahrenheit) tempC * 9.0 / 5.0 + 32.0 else tempC
        return "\${v.roundToInt()}°"
    }

    fun formatWind(windKmh: Double, useFahrenheit: Boolean): String {
        return if (useFahrenheit) {
            "\${(windKmh * 0.621371).roundToInt()} mph"
        } else {
            "\${windKmh.roundToInt()} km/h"
        }
    }

    fun formatAge(fetchedAtMs: Long): String {
        if (fetchedAtMs <= 0L) return ""
        val diffMin = ((System.currentTimeMillis() - fetchedAtMs) / 60_000L).coerceAtLeast(0L)
        return when {
            diffMin < 1L -> "Updated just now"
            diffMin < 60L -> "Updated \${diffMin}m ago"
            else -> "Updated \${diffMin / 60L}h ago"
        }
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
import android.bluetooth.BluetoothClass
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
import android.media.AudioAttributes
import android.media.AudioFocusRequest
import android.media.AudioManager
import android.media.ToneGenerator
import android.text.Editable
import android.text.TextWatcher
import android.graphics.Rect
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.location.Location
import android.location.LocationListener
import android.location.LocationManager
import android.net.ConnectivityManager
import android.net.Network
import android.net.NetworkCapabilities
import android.net.NetworkRequest
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.os.SystemClock
import android.provider.Settings
import android.text.TextUtils
import android.view.Gravity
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
import android.widget.SeekBar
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
import org.osmdroid.tileprovider.tilesource.XYTileSource
import org.osmdroid.util.GeoPoint
import org.osmdroid.views.MapView
import org.osmdroid.views.overlay.Marker
import java.io.File
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale
import kotlin.math.abs
import kotlin.math.roundToInt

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

data class CarColorPreset(
    val id: String,
    val name: String,
    val hex: String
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
        private const val EXTRA_BG_SOURCE_SWITCH_RETURN = "bg_source_switch_return"
        private const val PREFS_NAME = "za001_launcher_prefs"
        private const val KEY_BOUND_WIDGET_ID = "bound_widget_id"
        private const val KEY_BOUND_WIDGET_P2_TOP = "bound_widget_id_p2_top"
        private const val KEY_BOUND_WIDGET_P2_BOTTOM = "bound_widget_id_p2_bottom"
        private const val KEY_BUILTIN_WIDGET_P2_TOP = "builtin_widget_p2_top"
        private const val KEY_BUILTIN_WIDGET_P2_BOTTOM = "builtin_widget_p2_bottom"
        private const val BUILTIN_WIDGET_TRIP = "gps_trip"
        private const val BUILTIN_WIDGET_COMPASS = "gps_compass"
        private const val KEY_TRIP_DISTANCE_M = "trip_distance_m"
        private const val KEY_TRIP_SECONDS = "trip_drive_seconds"
        private const val KEY_TRIP_MAX_MPS = "trip_max_speed_mps"
        private const val SLOT_MIDDLE = "middle"
        private const val SLOT_P2_TOP = "p2_top"
        private const val SLOT_P2_BOTTOM = "p2_bottom"
        private const val KEY_DOCK_PREFIX = "dock_slot_pkg_"
        private const val KEY_DOCK_ICON_PREFIX = "dock_slot_icon_"
        private const val KEY_USE_MPH = "launcher_use_mph"
        private const val KEY_WEATHER_USE_F = "launcher_weather_use_f"
        private const val KEY_SHOW_MAP = "launcher_show_map"
        private const val KEY_LAST_LAT = "launcher_last_lat"
        private const val KEY_LAST_LON = "launcher_last_lon"
        private const val KEY_CAR_GRAPHIC = "launcher_car_graphic"
        private const val KEY_CAR_COLOR = "launcher_car_color"
        private const val KEY_HOME_LAYOUT = "launcher_home_layout"
        private const val LAYOUT_CLASSIC = "classic"
        private const val LAYOUT_CENTER_SPEED = "center_speed"
        private const val KEY_THEME_ID = "launcher_theme_id"
        private const val KEY_GITHUB_REPO = "launcher_github_repo"
        private const val KEY_PENDING_UPDATE_VERSION = "launcher_pending_update_version"
        private const val KEY_AUDIO_PERM_ASKED = "launcher_audio_perm_asked"
        private const val KEY_BT_PERM_ASKED = "launcher_bt_perm_asked"
        private const val KEY_BT_CUSTOM_NAME_PREFIX = "launcher_bt_custom_name_"
        private const val KEY_PHONE_PERMS_ASKED = "launcher_phone_perms_asked"
        private const val REQ_PHONE_PERMS = 1005
        private const val REQ_CALL_PERM = 1004
        private const val KEY_NAV_LAUNCH_MODE = "launcher_nav_launch_mode"
        private const val NAV_MODE_IN_CARD = "in_card"
        private const val NAV_MODE_FULLSCREEN = "fullscreen"
        private const val NAV_MODE_WINDOW = "window"
        private const val WINDOWING_MODE_FREEFORM = 5
        private const val DRAWER_SENTINEL = "__APP_DRAWER__"
        private const val LAUNCHER_SETTINGS_SENTINEL = "__LAUNCHER_SETTINGS__"
        private const val PHONE_DIALER_SENTINEL = "__PHONE_DIALER__"
        private const val BT_MUSIC_SENTINEL = "__BT_MUSIC__"
        private const val COMAPS_PRIMARY_PKG = "${cfg.comapsPackage}"
        private const val DEFAULT_THEME_ID = "${cfg.themeId}"
        private const val DEFAULT_CAR_GRAPHIC = "${
            cfg.carGraphic === 'fusion' || cfg.carGraphic === 'truck' || cfg.carGraphic === 'suv'
              ? cfg.carGraphic
              : 'generic'
          }"
        private const val DEFAULT_CAR_COLOR = "${
            CAR_COLOR_PRESETS.some((c) => c.id === cfg.carColor) ? cfg.carColor : 'default'
          }"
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

    private val carColorPresets = listOf(
        CarColorPreset("default", "Stock", "#94A3B8"),
        CarColorPreset("white", "Pearl White", "#F3F6FA"),
        CarColorPreset("silver", "Metallic Silver", "#B4C0CF"),
        CarColorPreset("grey", "Graphite Grey", "#525D6E"),
        CarColorPreset("black", "Jet Black", "#181D27"),
        CarColorPreset("blue", "Cobalt Blue", "#1E5EFF"),
        CarColorPreset("red", "Crimson Red", "#D9232E"),
        CarColorPreset("green", "Emerald Green", "#15803D"),
        CarColorPreset("amber", "Sunset Orange", "#EA580C")
    )

    private lateinit var appWidgetManager: AppWidgetManager
    private lateinit var appWidgetHost: AppWidgetHost
    private lateinit var rootWallpaper: FrameLayout
    private lateinit var homePagerContainer: FrameLayout
    private lateinit var pageMainHome: FrameLayout
    private lateinit var pageWidgets: LinearLayout
    private lateinit var pageDot0: View
    private lateinit var pageDot1: View
    private lateinit var weatherCard: LinearLayout
    private lateinit var txtWeatherLocation: TextView
    private lateinit var btnWeatherUnitToggle: TextView
    private lateinit var btnWeatherRefresh: ImageButton
    private lateinit var imgWeatherIcon: ImageView
    private lateinit var txtWeatherTemp: TextView
    private lateinit var txtWeatherCondition: TextView
    private lateinit var txtWeatherHighLow: TextView
    private lateinit var txtWeatherMetrics: TextView
    private lateinit var txtWeatherUpdated: TextView
    private lateinit var hourTimeViews: List<TextView>
    private lateinit var hourIconViews: List<ImageView>
    private lateinit var hourTempViews: List<TextView>
    private lateinit var hourPopViews: List<TextView>
    private lateinit var widgetP2TopCard: FrameLayout
    private lateinit var widgetP2TopContainer: FrameLayout
    private lateinit var widgetP2TopEmpty: LinearLayout
    private lateinit var btnWidgetP2TopManage: TextView
    private lateinit var widgetP2BottomCard: FrameLayout
    private lateinit var widgetP2BottomContainer: FrameLayout
    private lateinit var widgetP2BottomEmpty: LinearLayout
    private lateinit var btnWidgetP2BottomManage: TextView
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
    private var txtBtStatusSubtitle: TextView? = null
    private lateinit var btnMediaSrcBt: LinearLayout
    private lateinit var imgMediaSrcBt: ImageView
    private lateinit var txtMediaSrcBt: TextView
    private lateinit var btnMediaSrcRadio: LinearLayout
    private lateinit var imgMediaSrcRadio: ImageView
    private lateinit var txtMediaSrcRadio: TextView
    private lateinit var radioLogoFrame: FrameLayout
    private lateinit var imgRadioStationLogo: ImageView
    private lateinit var txtTrackTitle: TextView
    private lateinit var txtTrackArtist: TextView
    private lateinit var mediaVisualizer: AudioVisualizerView
    private lateinit var btnMediaPlayPause: ImageButton
    private lateinit var appDrawerOverlay: LinearLayout
    private lateinit var appDrawerRecycler: RecyclerView
    private lateinit var launcherSettingsOverlay: LinearLayout
    private lateinit var settingsLeftCard: LinearLayout
    private lateinit var phoneOverlay: LinearLayout
    private lateinit var btMusicOverlay: LinearLayout
    private lateinit var btMusicVisualCard: FrameLayout
    private lateinit var btMusicVisualizer: AudioVisualizerView
    private lateinit var txtBtMusicConnected: TextView
    private lateinit var txtBtMusicTitle: TextView
    private lateinit var txtBtMusicAlbum: TextView
    private lateinit var txtBtMusicArtist: TextView
    private lateinit var seekBtMusicProgress: SeekBar
    private lateinit var txtBtMusicElapsed: TextView
    private lateinit var txtBtMusicDuration: TextView
    private lateinit var btnBtMusicPlayPause: ImageButton
    private lateinit var txtPhoneConnectedSub: TextView
    private lateinit var tabPhoneDialer: TextView
    private lateinit var tabPhoneFavorites: TextView
    private lateinit var tabPhoneContacts: TextView
    private lateinit var tabPhoneRecents: TextView
    private lateinit var panelPhoneDialer: LinearLayout
    private lateinit var panelPhoneFavorites: LinearLayout
    private lateinit var panelPhoneContacts: LinearLayout
    private lateinit var panelPhoneRecents: LinearLayout
    private lateinit var phoneDialerDisplayCard: LinearLayout
    private lateinit var txtDialedNumber: TextView
    private lateinit var txtDialerMatch: TextView
    private lateinit var editContactSearch: EditText
    private lateinit var btnContactsGrantPerm: TextView
    private lateinit var btnRecentsGrantPerm: TextView
    private lateinit var recyclerPhoneFavorites: RecyclerView
    private lateinit var recyclerPhoneContacts: RecyclerView
    private lateinit var recyclerPhoneRecents: RecyclerView
    private lateinit var txtFavoritesEmpty: TextView
    private lateinit var txtContactsEmpty: TextView
    private lateinit var txtRecentsEmpty: TextView
    private lateinit var settingsRightCard: LinearLayout
    private lateinit var btnUnitKmh: TextView
    private lateinit var btnUnitMph: TextView
    private lateinit var btnLayoutClassic: TextView
    private lateinit var btnLayoutCenterSpeed: TextView
    private lateinit var btnLeftCarSpeed: TextView
    private lateinit var btnLeftComaps: TextView
    private lateinit var btnCarGeneric: TextView
    private lateinit var btnCarTruck: TextView
    private lateinit var btnCarSuv: TextView
    private lateinit var btnCarFusion: TextView
    private lateinit var txtCarColorLabel: TextView
    private lateinit var carColorSwatches: List<View>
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
    private var mapNetworkCallback: ConnectivityManager.NetworkCallback? = null
    private var lastSavedCoordsMs = 0L
    private var currentHomePage = 0
    private var pagerDownX = 0f
    private var pagerDownY = 0f
    private var pagerTracking = false
    private var isSwipingHomePages = false
    private var pendingWidgetSlotKey = SLOT_MIDDLE
    private var weatherUseFahrenheit = USE_MPH
    private var latestWeather: WeatherSnapshot? = null
    private var isWeatherLoading = false
    private var lastWeatherFetchMs = 0L
    private var lastWeatherFetchLat = Double.NaN
    private var lastWeatherFetchLon = Double.NaN
    private var lastLocation: Location? = null
    private var locationManager: LocationManager? = null
    private val uiScope = CoroutineScope(Dispatchers.Main + Job())
    private var lastArtKey = ""
    private var useMph = USE_MPH
    private var showMapCard = DEFAULT_SHOW_MAP
    private var navLaunchMode = NAV_MODE_IN_CARD
    private var carGraphic = DEFAULT_CAR_GRAPHIC
    private var carColor = DEFAULT_CAR_COLOR
    private var cachedCarBitmapKey = ""
    private var cachedCarBitmap: Bitmap? = null
    private var carRenderToken = 0
    private var homeLayout = DEFAULT_HOME_LAYOUT
    private var currentThemeId = DEFAULT_THEME_ID
    private var selectedIconPickerSlot = 0
    private var isCoMapsPipActive = false
    private val btConnectedDevices = LinkedHashMap<String, String>()
    private var btProxyDeviceAddress: String? = null
    private var btProxyDeviceName: String? = null
    private var btProxyQueryPending = false
    private var lastConnectedDeviceAddress: String? = null
    private var lastConnectedPhoneName: String? = null
    private var showingRadioSource = false
    private var btMusicUserSeeking = false
    private val bgSwitchHandler = Handler(Looper.getMainLooper())
    private var bgSwitchReturnExpectedUntilMs = 0L
    private val tripWidgetBindings = LinkedHashMap<String, TripWidgetRefs>()
    private val compassWidgetBindings = LinkedHashMap<String, CompassWidgetRefs>()
    private var tripDistanceMeters = 0.0
    private var tripDriveSeconds = 0L
    private var tripMaxSpeedMps = 0f
    private var lastTripLocation: Location? = null
    private var lastTripMovingAtMs = 0L
    private var lastTripSaveMs = 0L
    private var lastCompassBearing = 0f
    private var hasCompassBearing = false
    private var lastAltitudeMeters = Double.NaN
    private var lastGpsAccuracyM = Float.NaN
    private val tripTimerRunnable = object : Runnable {
        override fun run() {
            val now = System.currentTimeMillis()
            if (lastTripMovingAtMs > 0L && now - lastTripMovingAtMs <= 15_000L) {
                tripDriveSeconds += 1L
                refreshDrivingWidgetsUi()
                if (now - lastTripSaveMs >= 10_000L) {
                    persistTripStats()
                }
            }
            bgSwitchHandler.postDelayed(this, 1000L)
        }
    }
    private val btMusicProgressRunnable = object : Runnable {
        override fun run() {
            if (::btMusicOverlay.isInitialized && btMusicOverlay.visibility == View.VISIBLE) {
                updateBtMusicProgressBar(MediaMonitorService.currentBtState)
                bgSwitchHandler.postDelayed(this, 500L)
            }
        }
    }

    private class TripWidgetRefs(
        val txtDistance: TextView,
        val txtDistanceUnit: TextView,
        val txtTime: TextView,
        val txtAvg: TextView,
        val txtAvgUnit: TextView,
        val txtMax: TextView,
        val txtMaxUnit: TextView
    )

    private class CompassWidgetRefs(
        val dialView: CompassDialView,
        val txtCardinal: TextView,
        val txtHeadingDetail: TextView,
        val txtGpsStatus: TextView,
        val txtElevation: TextView,
        val txtElevationUnit: TextView
    )
    private var pendingReturnHomeRunnable: Runnable? = null
    private var pendingBtWakeRunnable: Runnable? = null
    private val drawerApps = mutableListOf<ResolveInfo>()
    private var phoneActiveTab = "dialer"
    private var dialedNumber = ""
    private val allPhoneContacts = mutableListOf<PhoneContact>()
    private val filteredPhoneContacts = mutableListOf<PhoneContact>()
    private val favoriteContacts = mutableListOf<PhoneContact>()
    private val recentCallEntries = mutableListOf<RecentCallEntry>()
    private var pendingCallNumber: String? = null
    private var pendingCallName: String? = null
    private var dtmfTone: ToneGenerator? = null

    private val packageReceiver = object : BroadcastReceiver() {
        override fun onReceive(context: Context?, intent: Intent?) {
            refreshAppDrawerApps()
        }
    }

    private val clockReceiver = object : BroadcastReceiver() {
        override fun onReceive(context: Context?, intent: Intent?) {
            updateClockAndDate()
            if (intent?.action == Intent.ACTION_SCREEN_ON || intent?.action == Intent.ACTION_USER_PRESENT) {
                MediaMonitorService.ensureConnectedAndSynced(this@MainActivity)
            }
        }
    }

    private val btReceiver = object : BroadcastReceiver() {
        override fun onReceive(context: Context?, intent: Intent?) {
            @Suppress("DEPRECATION")
            val device = intent?.getParcelableExtra<BluetoothDevice>(BluetoothDevice.EXTRA_DEVICE)
            val addr = device?.address
            val extraName = intent?.getStringExtra(BluetoothDevice.EXTRA_NAME)?.trim()?.takeIf { it.isNotEmpty() }
            val devName = readBluetoothDeviceName(device) ?: extraName
            when (intent?.action) {
                BluetoothDevice.ACTION_ACL_CONNECTED -> {
                    if (addr != null) {
                        btConnectedDevices[addr] = devName ?: btConnectedDevices[addr].orEmpty()
                    }
                }
                BluetoothDevice.ACTION_ACL_DISCONNECTED -> {
                    if (addr != null) {
                        val removedName = btConnectedDevices.remove(addr)
                        if (btProxyDeviceAddress == addr ||
                            (btProxyDeviceName != null && (btProxyDeviceName == devName || btProxyDeviceName == removedName))
                        ) {
                            btProxyDeviceAddress = null
                            btProxyDeviceName = null
                        }
                    }
                }
                BluetoothDevice.ACTION_NAME_CHANGED,
                "android.bluetooth.device.action.ALIAS_CHANGED" -> {
                    if (addr != null && !devName.isNullOrEmpty()) {
                        if (btConnectedDevices.containsKey(addr) || addr == btProxyDeviceAddress || addr == lastConnectedDeviceAddress) {
                            btConnectedDevices[addr] = devName
                        }
                        if (btProxyDeviceAddress == addr || (btProxyDeviceAddress == null && btProxyDeviceName != null)) {
                            btProxyDeviceName = devName
                        }
                    }
                }
                BluetoothAdapter.ACTION_CONNECTION_STATE_CHANGED -> {
                    val state = intent.getIntExtra(BluetoothAdapter.EXTRA_CONNECTION_STATE, -1)
                    if (state == BluetoothAdapter.STATE_CONNECTED && addr != null) {
                        btConnectedDevices[addr] = devName ?: btConnectedDevices[addr].orEmpty()
                    } else if (state == BluetoothAdapter.STATE_DISCONNECTED && addr != null) {
                        val removedName = btConnectedDevices.remove(addr)
                        if (btProxyDeviceAddress == addr ||
                            (btProxyDeviceName != null && (btProxyDeviceName == devName || btProxyDeviceName == removedName))
                        ) {
                            btProxyDeviceAddress = null
                            btProxyDeviceName = null
                        }
                    }
                }
                BluetoothAdapter.ACTION_STATE_CHANGED -> {
                    val state = intent.getIntExtra(BluetoothAdapter.EXTRA_STATE, BluetoothAdapter.STATE_OFF)
                    if (state != BluetoothAdapter.STATE_ON) {
                        btConnectedDevices.clear()
                        btProxyDeviceAddress = null
                        btProxyDeviceName = null
                    }
                }
                "android.bluetooth.a2dp.profile.action.CONNECTION_STATE_CHANGED",
                "android.bluetooth.a2dp-sink.profile.action.CONNECTION_STATE_CHANGED",
                "android.bluetooth.headset.profile.action.CONNECTION_STATE_CHANGED",
                "android.bluetooth.headsetclient.profile.action.CONNECTION_STATE_CHANGED",
                "android.bluetooth.avrcp-controller.profile.action.CONNECTION_STATE_CHANGED" -> {
                    val state = intent.getIntExtra(BluetoothProfile.EXTRA_STATE, -1)
                    if (state == BluetoothProfile.STATE_CONNECTED && addr != null) {
                        btConnectedDevices[addr] = devName ?: btConnectedDevices[addr].orEmpty()
                    } else if (state == BluetoothProfile.STATE_DISCONNECTED && addr != null) {
                        val removedName = btConnectedDevices.remove(addr)
                        if (btProxyDeviceAddress == addr ||
                            (btProxyDeviceName != null && (btProxyDeviceName == devName || btProxyDeviceName == removedName))
                        ) {
                            btProxyDeviceAddress = null
                            btProxyDeviceName = null
                        }
                    }
                }
            }
            refreshBluetoothStatus(forceProxyRefresh = intent?.action == BluetoothDevice.ACTION_NAME_CHANGED ||
                intent?.action == "android.bluetooth.device.action.ALIAS_CHANGED")
        }
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        configureOsmdroid()
        setContentView(R.layout.activity_main)

        appWidgetManager = AppWidgetManager.getInstance(this)
        appWidgetHost = AppWidgetHost(this, APPWIDGET_HOST_ID)

        rootWallpaper = findViewById(R.id.rootWallpaper)
        homePagerContainer = findViewById(R.id.homePagerContainer)
        pageMainHome = findViewById(R.id.pageMainHome)
        pageWidgets = findViewById(R.id.pageWidgets)
        pageDot0 = findViewById(R.id.pageDot0)
        pageDot1 = findViewById(R.id.pageDot1)
        weatherCard = findViewById(R.id.weatherCard)
        txtWeatherLocation = findViewById(R.id.txtWeatherLocation)
        btnWeatherUnitToggle = findViewById(R.id.btnWeatherUnitToggle)
        btnWeatherRefresh = findViewById(R.id.btnWeatherRefresh)
        imgWeatherIcon = findViewById(R.id.imgWeatherIcon)
        txtWeatherTemp = findViewById(R.id.txtWeatherTemp)
        txtWeatherCondition = findViewById(R.id.txtWeatherCondition)
        txtWeatherHighLow = findViewById(R.id.txtWeatherHighLow)
        txtWeatherMetrics = findViewById(R.id.txtWeatherMetrics)
        txtWeatherUpdated = findViewById(R.id.txtWeatherUpdated)
        hourTimeViews = listOf(
            findViewById(R.id.txtHourTime0),
            findViewById(R.id.txtHourTime1),
            findViewById(R.id.txtHourTime2),
            findViewById(R.id.txtHourTime3)
        )
        hourIconViews = listOf(
            findViewById(R.id.imgHourIcon0),
            findViewById(R.id.imgHourIcon1),
            findViewById(R.id.imgHourIcon2),
            findViewById(R.id.imgHourIcon3)
        )
        hourTempViews = listOf(
            findViewById(R.id.txtHourTemp0),
            findViewById(R.id.txtHourTemp1),
            findViewById(R.id.txtHourTemp2),
            findViewById(R.id.txtHourTemp3)
        )
        hourPopViews = listOf(
            findViewById(R.id.txtHourPop0),
            findViewById(R.id.txtHourPop1),
            findViewById(R.id.txtHourPop2),
            findViewById(R.id.txtHourPop3)
        )
        widgetP2TopCard = findViewById(R.id.widgetP2TopCard)
        widgetP2TopContainer = findViewById(R.id.widgetP2TopContainer)
        widgetP2TopEmpty = findViewById(R.id.widgetP2TopEmpty)
        btnWidgetP2TopManage = findViewById(R.id.btnWidgetP2TopManage)
        widgetP2BottomCard = findViewById(R.id.widgetP2BottomCard)
        widgetP2BottomContainer = findViewById(R.id.widgetP2BottomContainer)
        widgetP2BottomEmpty = findViewById(R.id.widgetP2BottomEmpty)
        btnWidgetP2BottomManage = findViewById(R.id.btnWidgetP2BottomManage)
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
        txtBtStatusSubtitle = findViewById(R.id.txtBtStatusSubtitle)
        btnMediaSrcBt = findViewById(R.id.btnMediaSrcBt)
        imgMediaSrcBt = findViewById(R.id.imgMediaSrcBt)
        txtMediaSrcBt = findViewById(R.id.txtMediaSrcBt)
        btnMediaSrcRadio = findViewById(R.id.btnMediaSrcRadio)
        imgMediaSrcRadio = findViewById(R.id.imgMediaSrcRadio)
        txtMediaSrcRadio = findViewById(R.id.txtMediaSrcRadio)
        radioLogoFrame = findViewById(R.id.radioLogoFrame)
        imgRadioStationLogo = findViewById(R.id.imgRadioStationLogo)
        txtTrackTitle = findViewById(R.id.txtTrackTitle)
        txtTrackArtist = findViewById(R.id.txtTrackArtist)
        mediaVisualizer = findViewById(R.id.mediaVisualizer)
        btnMediaPlayPause = findViewById(R.id.btnMediaPlayPause)
        appDrawerOverlay = findViewById(R.id.appDrawerOverlay)
        appDrawerRecycler = findViewById(R.id.appDrawerRecycler)
        launcherSettingsOverlay = findViewById(R.id.launcherSettingsOverlay)
        phoneOverlay = findViewById(R.id.phoneOverlay)
        btMusicOverlay = findViewById(R.id.btMusicOverlay)
        btMusicVisualCard = findViewById(R.id.btMusicVisualCard)
        btMusicVisualizer = findViewById(R.id.btMusicVisualizer)
        txtBtMusicConnected = findViewById(R.id.txtBtMusicConnected)
        txtBtMusicTitle = findViewById(R.id.txtBtMusicTitle)
        txtBtMusicAlbum = findViewById(R.id.txtBtMusicAlbum)
        txtBtMusicArtist = findViewById(R.id.txtBtMusicArtist)
        seekBtMusicProgress = findViewById(R.id.seekBtMusicProgress)
        txtBtMusicElapsed = findViewById(R.id.txtBtMusicElapsed)
        txtBtMusicDuration = findViewById(R.id.txtBtMusicDuration)
        btnBtMusicPlayPause = findViewById(R.id.btnBtMusicPlayPause)
        txtPhoneConnectedSub = findViewById(R.id.txtPhoneConnectedSub)
        tabPhoneDialer = findViewById(R.id.tabPhoneDialer)
        tabPhoneFavorites = findViewById(R.id.tabPhoneFavorites)
        tabPhoneContacts = findViewById(R.id.tabPhoneContacts)
        tabPhoneRecents = findViewById(R.id.tabPhoneRecents)
        panelPhoneDialer = findViewById(R.id.panelPhoneDialer)
        panelPhoneFavorites = findViewById(R.id.panelPhoneFavorites)
        panelPhoneContacts = findViewById(R.id.panelPhoneContacts)
        panelPhoneRecents = findViewById(R.id.panelPhoneRecents)
        phoneDialerDisplayCard = findViewById(R.id.phoneDialerDisplayCard)
        txtDialedNumber = findViewById(R.id.txtDialedNumber)
        txtDialerMatch = findViewById(R.id.txtDialerMatch)
        editContactSearch = findViewById(R.id.editContactSearch)
        btnContactsGrantPerm = findViewById(R.id.btnContactsGrantPerm)
        btnRecentsGrantPerm = findViewById(R.id.btnRecentsGrantPerm)
        recyclerPhoneFavorites = findViewById(R.id.recyclerPhoneFavorites)
        recyclerPhoneContacts = findViewById(R.id.recyclerPhoneContacts)
        recyclerPhoneRecents = findViewById(R.id.recyclerPhoneRecents)
        txtFavoritesEmpty = findViewById(R.id.txtFavoritesEmpty)
        txtContactsEmpty = findViewById(R.id.txtContactsEmpty)
        txtRecentsEmpty = findViewById(R.id.txtRecentsEmpty)
        settingsLeftCard = findViewById(R.id.settingsLeftCard)
        settingsRightCard = findViewById(R.id.settingsRightCard)
        btnUnitKmh = findViewById(R.id.btnUnitKmh)
        btnUnitMph = findViewById(R.id.btnUnitMph)
        btnLayoutClassic = findViewById(R.id.btnLayoutClassic)
        btnLayoutCenterSpeed = findViewById(R.id.btnLayoutCenterSpeed)
        btnLeftCarSpeed = findViewById(R.id.btnLeftCarSpeed)
        btnLeftComaps = findViewById(R.id.btnLeftComaps)
        btnCarGeneric = findViewById(R.id.btnCarGeneric)
        btnCarTruck = findViewById(R.id.btnCarTruck)
        btnCarSuv = findViewById(R.id.btnCarSuv)
        btnCarFusion = findViewById(R.id.btnCarFusion)
        txtCarColorLabel = findViewById(R.id.txtCarColorLabel)
        carColorSwatches = listOf(
            findViewById(R.id.btnCarColor0),
            findViewById(R.id.btnCarColor1),
            findViewById(R.id.btnCarColor2),
            findViewById(R.id.btnCarColor3),
            findViewById(R.id.btnCarColor4),
            findViewById(R.id.btnCarColor5),
            findViewById(R.id.btnCarColor6),
            findViewById(R.id.btnCarColor7),
            findViewById(R.id.btnCarColor8)
        )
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
        carColor = prefs.getString(KEY_CAR_COLOR, DEFAULT_CAR_COLOR) ?: DEFAULT_CAR_COLOR
        homeLayout = prefs.getString(KEY_HOME_LAYOUT, DEFAULT_HOME_LAYOUT) ?: DEFAULT_HOME_LAYOUT
        currentThemeId = prefs.getString(KEY_THEME_ID, DEFAULT_THEME_ID) ?: DEFAULT_THEME_ID
        txtSpeedUnit.text = if (useMph) "mph" else "km/h"
        applyCarGraphic()
        applyHomeLayout()
        setupLeftCard()
        syncLeftCardVisibility()
        if (prefs.contains(KEY_THEME_ID)) {
            applyColorTheme(currentThemeId)
        }
        updateClockAndDate()
        weatherUseFahrenheit = if (prefs.contains(KEY_WEATHER_USE_F)) {
            prefs.getBoolean(KEY_WEATHER_USE_F, useMph)
        } else {
            useMph
        }
        tripDistanceMeters = prefs.getFloat(KEY_TRIP_DISTANCE_M, 0f).toDouble()
        tripDriveSeconds = prefs.getLong(KEY_TRIP_SECONDS, 0L)
        tripMaxSpeedMps = prefs.getFloat(KEY_TRIP_MAX_MPS, 0f)
        setupHomePager()
        setupWeatherCard()
        setupWidgetHost()
        setupMediaControls()
        setupCustomizableDock()
        setupAppDrawer()
        val pkgFilter = IntentFilter().apply {
            addAction(Intent.ACTION_PACKAGE_ADDED)
            addAction(Intent.ACTION_PACKAGE_REMOVED)
            addAction(Intent.ACTION_PACKAGE_REPLACED)
            addAction(Intent.ACTION_PACKAGE_CHANGED)
            addDataScheme("package")
        }
        try {
            registerReceiver(packageReceiver, pkgFilter)
        } catch (_: Exception) {
        }
        val btFilter = IntentFilter().apply {
            addAction(BluetoothAdapter.ACTION_STATE_CHANGED)
            addAction(BluetoothAdapter.ACTION_CONNECTION_STATE_CHANGED)
            addAction(BluetoothDevice.ACTION_ACL_CONNECTED)
            addAction(BluetoothDevice.ACTION_ACL_DISCONNECTED)
            addAction(BluetoothDevice.ACTION_NAME_CHANGED)
            addAction("android.bluetooth.device.action.ALIAS_CHANGED")
            addAction("android.bluetooth.a2dp.profile.action.CONNECTION_STATE_CHANGED")
            addAction("android.bluetooth.a2dp-sink.profile.action.CONNECTION_STATE_CHANGED")
            addAction("android.bluetooth.headset.profile.action.CONNECTION_STATE_CHANGED")
            addAction("android.bluetooth.headsetclient.profile.action.CONNECTION_STATE_CHANGED")
            addAction("android.bluetooth.avrcp-controller.profile.action.CONNECTION_STATE_CHANGED")
        }
        try {
            ContextCompat.registerReceiver(this, btReceiver, btFilter, ContextCompat.RECEIVER_EXPORTED)
        } catch (_: Exception) {
            try {
                registerReceiver(btReceiver, btFilter)
            } catch (_: Exception) {
            }
        }
        setupLauncherSettingsOverlay()
        setupMaterialIconPickerOverlay()
        setupPhoneOverlay()
        setupBtMusicOverlay()
        requestGpsIfNeeded()
        refreshBluetoothStatus()
        refreshWeatherIfNeeded(force = false)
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
        val isBgSwitchReturn = intent.getBooleanExtra(EXTRA_BG_SOURCE_SWITCH_RETURN, false) ||
            SystemClock.elapsedRealtime() <= bgSwitchReturnExpectedUntilMs
        bgSwitchReturnExpectedUntilMs = 0L
        if (!isBgSwitchReturn) {
            if (btMusicOverlay.visibility == View.VISIBLE) {
                closeBtMusicOverlay()
            }
            if (currentHomePage != 0) {
                setHomePage(0, animate = true)
            }
        }
    }

    override fun onStart() {
        super.onStart()
        appWidgetHost.startListening()
        val timeAndWakeFilter = IntentFilter().apply {
            addAction(Intent.ACTION_TIME_TICK)
            addAction(Intent.ACTION_SCREEN_ON)
            addAction(Intent.ACTION_USER_PRESENT)
        }
        registerReceiver(clockReceiver, timeAndWakeFilter)
        updateClockAndDate()
        refreshBluetoothStatus()
        MediaMonitorService.ensureConnectedAndSynced(this)
    }

    override fun onStop() {
        super.onStop()
        appWidgetHost.stopListening()
        try { unregisterReceiver(clockReceiver) } catch (_: Exception) {}
    }

    override fun onResume() {
        super.onResume()
        cancelPendingReturnHome()
        MediaMonitorService.ensureConnectedAndSynced(this)
        mapView.onResume()
        if (showMapCard) {
            mapView.post { refreshInCardMapTiles() }
        }
        if (btMusicOverlay.visibility == View.VISIBLE) {
            mediaVisualizer.onHostPause()
            btMusicVisualizer.onHostResume()
            bgSwitchHandler.removeCallbacks(btMusicProgressRunnable)
            bgSwitchHandler.post(btMusicProgressRunnable)
        } else {
            btMusicVisualizer.onHostPause()
            mediaVisualizer.onHostResume()
        }
        refreshBluetoothStatus(forceProxyRefresh = true)
        refreshPipHintUi()
        bgSwitchHandler.removeCallbacks(tripTimerRunnable)
        bgSwitchHandler.postDelayed(tripTimerRunnable, 1000L)
        refreshDrivingWidgetsUi()
        if (appDrawerOverlay.visibility == View.VISIBLE) {
            refreshAppDrawerApps()
        }
    }

    override fun onWindowFocusChanged(hasFocus: Boolean) {
        super.onWindowFocusChanged(hasFocus)
        if (hasFocus) {
            refreshBluetoothStatus(forceProxyRefresh = true)
        }
    }

    override fun onPause() {
        super.onPause()
        bgSwitchHandler.removeCallbacks(btMusicProgressRunnable)
        bgSwitchHandler.removeCallbacks(tripTimerRunnable)
        persistTripStats()
        mediaVisualizer.onHostPause()
        btMusicVisualizer.onHostPause()
        mapView.onPause()
    }

    override fun onDestroy() {
        cancelPendingReturnHome()
        bgSwitchHandler.removeCallbacks(btMusicProgressRunnable)
        bgSwitchHandler.removeCallbacks(tripTimerRunnable)
        persistTripStats()
        try {
            mapNetworkCallback?.let { cb ->
                val cm = getSystemService(Context.CONNECTIVITY_SERVICE) as? ConnectivityManager
                cm?.unregisterNetworkCallback(cb)
            }
            mapNetworkCallback = null
        } catch (_: Throwable) {
        }
        try { mapView.onDetach() } catch (_: Throwable) {}
        try { unregisterReceiver(packageReceiver) } catch (_: Exception) {}
        try { unregisterReceiver(btReceiver) } catch (_: Exception) {}
        try { dtmfTone?.release() } catch (_: Throwable) {}
        dtmfTone = null
        mediaVisualizer.onHostPause()
        btMusicVisualizer.onHostPause()
        super.onDestroy()
    }

    private fun cancelPendingReturnHome(clearWindow: Boolean = false) {
        pendingReturnHomeRunnable?.let { bgSwitchHandler.removeCallbacks(it) }
        pendingReturnHomeRunnable = null
        if (clearWindow) {
            pendingBtWakeRunnable?.let { bgSwitchHandler.removeCallbacks(it) }
            pendingBtWakeRunnable = null
            bgSwitchReturnExpectedUntilMs = 0L
        }
    }

    private fun scheduleReturnHomeAfterBackgroundSwitch(delayMs: Long = 650L) {
        cancelPendingReturnHome()
        bgSwitchReturnExpectedUntilMs = SystemClock.elapsedRealtime() + delayMs + 1500L
        val runnable = Runnable {
            pendingReturnHomeRunnable = null
            try {
                val homeIntent = Intent(this, MainActivity::class.java).apply {
                    action = Intent.ACTION_MAIN
                    addCategory(Intent.CATEGORY_HOME)
                    putExtra(EXTRA_BG_SOURCE_SWITCH_RETURN, true)
                    addFlags(
                        Intent.FLAG_ACTIVITY_NEW_TASK or
                            Intent.FLAG_ACTIVITY_REORDER_TO_FRONT or
                            Intent.FLAG_ACTIVITY_SINGLE_TOP
                    )
                }
                startActivity(homeIntent)
                @Suppress("DEPRECATION")
                overridePendingTransition(0, 0)
            } catch (_: Exception) {
            }
        }
        pendingReturnHomeRunnable = runnable
        bgSwitchHandler.postDelayed(runnable, delayMs)
    }

    @SuppressLint("MissingPermission")
    private fun readBluetoothDeviceName(device: BluetoothDevice?): String? {
        if (device == null) return null
        return try {
            val publicAlias = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                try {
                    device.alias?.trim()?.takeIf { it.isNotEmpty() }
                } catch (_: Throwable) {
                    null
                }
            } else {
                null
            }
            if (publicAlias != null) return publicAlias

            // Android 10 (API 29 / UIS8581A) and earlier store custom Bluetooth renames
            // in hidden getAlias() / getAliasName() methods instead of public device.alias
            val hiddenAlias = try {
                (device.javaClass.getMethod("getAlias").invoke(device) as? String)
                    ?.trim()
                    ?.takeIf { it.isNotEmpty() }
            } catch (_: Throwable) {
                null
            }
            if (hiddenAlias != null) return hiddenAlias

            val rawName = try {
                device.name?.trim()?.takeIf { it.isNotEmpty() }
            } catch (_: Throwable) {
                null
            }

            val hiddenAliasName = try {
                (device.javaClass.getMethod("getAliasName").invoke(device) as? String)
                    ?.trim()
                    ?.takeIf { it.isNotEmpty() && !it.equals(device.address, ignoreCase = true) }
            } catch (_: Throwable) {
                null
            }
            hiddenAliasName ?: rawName
        } catch (_: SecurityException) {
            null
        } catch (_: Throwable) {
            null
        }
    }

    @SuppressLint("MissingPermission")
    private fun isPhoneBluetoothDevice(device: BluetoothDevice): Boolean {
        return try {
            device.bluetoothClass?.majorDeviceClass == BluetoothClass.Device.Major.PHONE
        } catch (_: Throwable) {
            false
        }
    }

    private fun readHeadUnitMcuBtName(): String? {
        val ignored = setOf("", "null", "none", "unknown", "disconnected", "0", "false", "n/a")
        val settingKeys = arrayOf(
            "bt_connect_device_name",
            "bt_connected_device_name",
            "bt_device_name",
            "bt_alias",
            "bt_phone_name",
            "bt_connect_name",
            "hcn_bt_connect_name",
            "hcn_bt_alias",
            "hcn_bt_name",
            "bluetooth_connected_name",
            "car_bt_name",
            "syu_bt_phone_name",
            "syu_bt_name",
            "goc_bt_name"
        )
        for (key in settingKeys) {
            val v = try {
                Settings.System.getString(contentResolver, key)
                    ?: Settings.Global.getString(contentResolver, key)
                    ?: Settings.Secure.getString(contentResolver, key)
            } catch (_: Throwable) {
                null
            }?.trim()
            if (!v.isNullOrEmpty() && v.lowercase() !in ignored) {
                return v
            }
        }
        val propKeys = arrayOf(
            "sys.bt.connect.name",
            "persist.bt.connect.name",
            "sys.hcn.bt.name",
            "persist.sys.bt.connect_name",
            "sys.fyt.bt.name"
        )
        try {
            val spClass = Class.forName("android.os.SystemProperties")
            val getMethod = spClass.getMethod("get", String::class.java, String::class.java)
            for (key in propKeys) {
                val v = (getMethod.invoke(null, key, "") as? String)?.trim()
                if (!v.isNullOrEmpty() && v.lowercase() !in ignored) {
                    return v
                }
            }
        } catch (_: Throwable) {
        }
        return null
    }

    private fun isHeadUnitMcuBtConnected(): Boolean {
        val stateKeys = arrayOf("bt_connect_state", "hcn_bt_connected", "bluetooth_connect_state")
        for (key in stateKeys) {
            try {
                if (Settings.System.getInt(contentResolver, key, 0) > 0 ||
                    Settings.Global.getInt(contentResolver, key, 0) > 0
                ) {
                    return true
                }
            } catch (_: Throwable) {
            }
        }
        return false
    }

    @SuppressLint("MissingPermission")
    private fun queryConnectedBluetoothProxies(adapter: BluetoothAdapter) {
        if (btProxyQueryPending) return
        btProxyQueryPending = true
        val profiles = intArrayOf(
            16, // HEADSET_CLIENT (automotive HFP hands-free)
            11, // A2DP_SINK (automotive Bluetooth audio)
            BluetoothProfile.HEADSET,
            BluetoothProfile.A2DP
        )
        var remaining = profiles.size
        for (profile in profiles) {
            val listener = object : BluetoothProfile.ServiceListener {
                override fun onServiceConnected(p: Int, proxy: BluetoothProfile) {
                    var foundPhone: String? = null
                    var foundPhoneAddr: String? = null
                    var foundAny: String? = null
                    var foundAnyAddr: String? = null
                    try {
                        for (dev in proxy.connectedDevices) {
                            val name = readBluetoothDeviceName(dev)
                            if (name != null) {
                                btConnectedDevices[dev.address] = name
                                if (isPhoneBluetoothDevice(dev) && foundPhone == null) {
                                    foundPhone = name
                                    foundPhoneAddr = dev.address
                                } else if (foundAny == null) {
                                    foundAny = name
                                    foundAnyAddr = dev.address
                                }
                            }
                        }
                    } catch (_: Throwable) {
                    } finally {
                        try {
                            adapter.closeProfileProxy(p, proxy)
                        } catch (_: Throwable) {
                        }
                    }
                    val chosen = foundPhone ?: foundAny
                    val chosenAddr = foundPhoneAddr ?: foundAnyAddr
                    if (chosen != null) {
                        btProxyDeviceAddress = chosenAddr
                        btProxyDeviceName = chosen
                        runOnUiThread { applyBtStatusUi(true, chosen, chosenAddr) }
                    }
                    remaining--
                    if (remaining <= 0) btProxyQueryPending = false
                }

                override fun onServiceDisconnected(p: Int) {
                    remaining--
                    if (remaining <= 0) btProxyQueryPending = false
                }
            }
            val ok = try {
                adapter.getProfileProxy(applicationContext, listener, profile)
            } catch (_: Throwable) {
                false
            }
            if (!ok) {
                remaining--
                if (remaining <= 0) btProxyQueryPending = false
            }
        }
    }

    private fun getCustomBtDeviceName(deviceAddress: String?): String? {
        val prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        if (!deviceAddress.isNullOrBlank()) {
            val byAddr = prefs.getString(KEY_BT_CUSTOM_NAME_PREFIX + deviceAddress, null)?.trim()
            if (!byAddr.isNullOrEmpty()) return byAddr
        }
        return prefs.getString(KEY_BT_CUSTOM_NAME_PREFIX + "default", null)?.trim()?.takeIf { it.isNotEmpty() }
    }

    private fun showRenameConnectedPhoneDialog() {
        val addrKey = lastConnectedDeviceAddress ?: "default"
        val prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val currentDisplayed = lastConnectedPhoneName.orEmpty()
        val density = resources.displayMetrics.density
        val pad = (18f * density).toInt()
        val box = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(pad, (12f * density).toInt(), pad, 0)
        }
        val input = EditText(this).apply {
            hint = "Display name for this phone"
            setText(currentDisplayed)
            setSelection(text.length)
            textSize = 18f
            setSingleLine(true)
        }
        box.addView(input)
        AlertDialog.Builder(this)
            .setTitle("Connected Phone Name")
            .setMessage("Override the displayed name for this phone, or tap Auto to use Bluetooth name.")
            .setView(box)
            .setPositiveButton("Save") { _, _ ->
                val custom = input.text?.toString()?.trim().orEmpty()
                if (custom.isEmpty()) {
                    prefs.edit()
                        .remove(KEY_BT_CUSTOM_NAME_PREFIX + addrKey)
                        .remove(KEY_BT_CUSTOM_NAME_PREFIX + "default")
                        .apply()
                } else {
                    prefs.edit()
                        .putString(KEY_BT_CUSTOM_NAME_PREFIX + addrKey, custom)
                        .apply()
                }
                refreshBluetoothStatus(forceProxyRefresh = true)
            }
            .setNeutralButton("Use Auto BT Name") { _, _ ->
                prefs.edit()
                    .remove(KEY_BT_CUSTOM_NAME_PREFIX + addrKey)
                    .remove(KEY_BT_CUSTOM_NAME_PREFIX + "default")
                    .apply()
                refreshBluetoothStatus(forceProxyRefresh = true)
            }
            .setNegativeButton("Cancel", null)
            .show()
    }

    private fun applyBtStatusUi(connected: Boolean, phoneName: String?, deviceAddress: String? = null) {
        imgBtStatusIcon?.setImageResource(
            if (connected) R.drawable.ic_bt_connected else R.drawable.ic_bt_disconnected
        )
        lastConnectedDeviceAddress = if (connected) deviceAddress else null
        val customOverride = if (connected) getCustomBtDeviceName(deviceAddress) else null
        val cleanName = (customOverride ?: phoneName)?.trim()?.takeIf { it.isNotEmpty() }
        lastConnectedPhoneName = if (connected) (cleanName ?: "Bluetooth Phone") else null
        if (::txtPhoneConnectedSub.isInitialized) {
            txtPhoneConnectedSub.text = if (lastConnectedPhoneName != null) {
                "·  \$lastConnectedPhoneName"
            } else {
                "·  Not Connected"
            }
        }
        if (::txtBtMusicConnected.isInitialized) {
            txtBtMusicConnected.text = lastConnectedPhoneName ?: "Not Connected"
        }
        val displayTitle = when {
            connected && cleanName != null -> cleanName
            connected -> "BT Connected"
            else -> "BT Disconnected"
        }
        txtBtStatusTitle?.text = displayTitle
        txtBtStatusTitle?.textSize = when {
            displayTitle.length > 18 -> 19f
            displayTitle.length > 13 -> 22f
            else -> 26f
        }
        txtBtStatusSubtitle?.text = when {
            connected && cleanName != null -> "BT Connected"
            else -> "Tap for Bluetooth"
        }
    }

    @SuppressLint("MissingPermission")
    private fun refreshBluetoothStatus(forceProxyRefresh: Boolean = false) {
        val mediaState = MediaMonitorService.currentState
        val btMediaActive = !mediaState.isRadio && (
            mediaState.isPlaying ||
                mediaState.sourcePackage.contains("bluetooth", ignoreCase = true) ||
                mediaState.sourcePackage.contains(".bt", ignoreCase = true)
            )

        var connected = btMediaActive || btConnectedDevices.isNotEmpty()
        var phoneName: String? = null
        var phoneAddr: String? = null
        var fallbackDeviceName: String? = null
        var fallbackDeviceAddr: String? = null

        try {
            @Suppress("DEPRECATION")
            val adapter = BluetoothAdapter.getDefaultAdapter()
            if (adapter != null && adapter.isEnabled) {
                // 0. Always re-read live alias/name for any tracked addresses so renames take effect immediately
                for (trackedAddr in btConnectedDevices.keys.toList()) {
                    try {
                        val fresh = readBluetoothDeviceName(adapter.getRemoteDevice(trackedAddr))
                        if (fresh != null) {
                            btConnectedDevices[trackedAddr] = fresh
                        }
                    } catch (_: Throwable) {
                    }
                }
                btProxyDeviceAddress?.let { proxyAddr ->
                    try {
                        val fresh = readBluetoothDeviceName(adapter.getRemoteDevice(proxyAddr))
                        if (fresh != null) {
                            btProxyDeviceName = fresh
                        }
                    } catch (_: Throwable) {
                    }
                }

                // 1. Check bonded devices using hidden isConnected() (works even if phone connected before launcher started)
                val bonded = try {
                    adapter.bondedDevices.orEmpty()
                } catch (_: Throwable) {
                    emptySet()
                }
                for (dev in bonded) {
                    val isDevConnected: Boolean? = try {
                        dev.javaClass.getMethod("isConnected").invoke(dev) as? Boolean
                    } catch (_: Throwable) {
                        null
                    }
                    if (isDevConnected == true) {
                        connected = true
                        val name = readBluetoothDeviceName(dev)
                        if (name != null) {
                            btConnectedDevices[dev.address] = name
                            if (isPhoneBluetoothDevice(dev) && phoneName == null) {
                                phoneName = name
                                phoneAddr = dev.address
                            } else if (fallbackDeviceName == null) {
                                fallbackDeviceName = name
                                fallbackDeviceAddr = dev.address
                            }
                        }
                    } else if (isDevConnected == false) {
                        val removedName = btConnectedDevices.remove(dev.address)
                        if (btProxyDeviceAddress == dev.address ||
                            (btProxyDeviceName != null && btProxyDeviceName == removedName)
                        ) {
                            btProxyDeviceAddress = null
                            btProxyDeviceName = null
                        }
                    } else if (btConnectedDevices.containsKey(dev.address)) {
                        // Even if isConnected() is unavailable on this ROM, keep the cached name fresh
                        val name = readBluetoothDeviceName(dev)
                        if (name != null) {
                            btConnectedDevices[dev.address] = name
                        }
                    }
                }
                if (btConnectedDevices.isEmpty() && phoneName == null && fallbackDeviceName == null) {
                    connected = btMediaActive
                }

                // 2. Check profile connection states (HFP / A2DP / Automotive Sink & Client)
                if (!connected || (phoneName == null && fallbackDeviceName == null)) {
                    val profiles = intArrayOf(
                        16, // HEADSET_CLIENT (HFP hands-free)
                        11, // A2DP_SINK (automotive head units)
                        12, // AVRCP_CONTROLLER
                        BluetoothProfile.HEADSET,
                        BluetoothProfile.A2DP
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

                // 3. Query live profile proxies asynchronously if name not yet known or forced on resume/focus
                if (forceProxyRefresh || (phoneName == null && fallbackDeviceName == null)) {
                    queryConnectedBluetoothProxies(adapter)
                }
            } else {
                btConnectedDevices.clear()
                btProxyDeviceAddress = null
                btProxyDeviceName = null
            }
        } catch (_: SecurityException) {
        } catch (_: Throwable) {
        }

        // 4. Fall back to live-refreshed broadcast-tracked device names or proxy name
        val trackedEntry = btConnectedDevices.entries.firstOrNull { it.value.isNotBlank() }
        var resolvedName = phoneName
            ?: fallbackDeviceName
            ?: trackedEntry?.value
            ?: (if (connected) btProxyDeviceName else null)
        val resolvedAddr = phoneAddr
            ?: fallbackDeviceAddr
            ?: trackedEntry?.key
            ?: (if (connected) btProxyDeviceAddress else null)

        // 5. Fallback for head units where the MCU Bluetooth chip manages pairing outside Android BluetoothAdapter
        if (!connected && isHeadUnitMcuBtConnected()) {
            connected = true
        }
        if (connected && resolvedName == null) {
            resolvedName = readHeadUnitMcuBtName()
        }

        applyBtStatusUi(connected, resolvedName, resolvedAddr)
    }

    private fun updateClockAndDate() {
        val now = Date()
        val timeStr = SimpleDateFormat("hh:mm", Locale.getDefault()).format(now)
        val ampmStr = SimpleDateFormat("a", Locale.getDefault()).format(now).uppercase()
        txtClock.text = timeStr
        txtClockAmPm.text = ampmStr
        txtDate.text = SimpleDateFormat("d MMMM yyyy", Locale.getDefault()).format(now)
        txtWeekday.text = SimpleDateFormat("EEEE", Locale.getDefault()).format(now)
    }

    private fun configureOsmdroid() {
        try {
            val osmConfig = Configuration.getInstance()
            osmConfig.load(applicationContext, getSharedPreferences("osmdroid_prefs", Context.MODE_PRIVATE))
            // Use app-internal persistent storage so Android 10+ Scoped Storage never blocks tile caching
            val baseDir = File(filesDir, "osmdroid").apply { mkdirs() }
            val tileDir = File(baseDir, "tiles").apply { mkdirs() }
            osmConfig.osmdroidBasePath = baseDir
            osmConfig.osmdroidTileCache = tileDir
            osmConfig.userAgentValue = "ZA001CarLauncher/1.0 (Android; \$packageName)"
            // Keep up to 250 MB of driven areas cached locally for 30 days for offline car use
            osmConfig.tileFileSystemCacheMaxBytes = 250L * 1024L * 1024L
            osmConfig.tileFileSystemCacheTrimBytes = 200L * 1024L * 1024L
            osmConfig.expirationOverrideDuration = 30L * 24L * 60L * 60L * 1000L
        } catch (_: Throwable) {
        }
    }

    private fun refreshInCardMapTiles() {
        try {
            mapView.setUseDataConnection(true)
            mapView.tileProvider.clearTileCache()
            mapView.invalidate()
        } catch (_: Throwable) {
        }
    }

    private fun syncLeftCardVisibility() {
        val mapVis = if (showMapCard) View.VISIBLE else View.GONE
        mapView.visibility = mapVis
        btnBackToCarView.visibility = mapVis
        btnOpenCoMapsFull.visibility = mapVis
        txtLeftCardHint.visibility = if (showMapCard) View.GONE else View.VISIBLE
        if (showMapCard) {
            try {
                mapView.onResume()
                mapView.setUseDataConnection(true)
                mapView.post {
                    refreshInCardMapTiles()
                }
            } catch (_: Throwable) {
            }
        }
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
        val cartoVoyager = XYTileSource(
            "CartoVoyager",
            0,
            19,
            256,
            ".png",
            arrayOf(
                "https://a.basemaps.cartocdn.com/rastertiles/voyager/",
                "https://b.basemaps.cartocdn.com/rastertiles/voyager/",
                "https://c.basemaps.cartocdn.com/rastertiles/voyager/",
                "https://d.basemaps.cartocdn.com/rastertiles/voyager/"
            )
        )
        mapView.setTileSource(cartoVoyager)
        mapView.setUseDataConnection(true)
        mapView.isTilesScaledToDpi = true
        mapView.setMultiTouchControls(true)
        try {
            mapView.overlayManager.tilesOverlay.loadingBackgroundColor = Color.parseColor("#161B2E")
            mapView.overlayManager.tilesOverlay.loadingLineColor = Color.parseColor("#2A3352")
        } catch (_: Throwable) {
        }
        mapView.controller.setZoom(16.0)

        val prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val savedLat = prefs.getString(KEY_LAST_LAT, null)?.toDoubleOrNull()
        val savedLon = prefs.getString(KEY_LAST_LON, null)?.toDoubleOrNull()
        val startPt = if (savedLat != null && savedLon != null) {
            GeoPoint(savedLat, savedLon)
        } else {
            GeoPoint(37.7749, -122.4194)
        }
        mapView.controller.setCenter(startPt)

        // Automatically reload map tiles when Wi-Fi or phone hotspot connects after car boot
        try {
            val cm = getSystemService(Context.CONNECTIVITY_SERVICE) as? ConnectivityManager
            val req = NetworkRequest.Builder()
                .addCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET)
                .build()
            val cb = object : ConnectivityManager.NetworkCallback() {
                override fun onAvailable(network: Network) {
                    runOnUiThread {
                        if (showMapCard) {
                            refreshInCardMapTiles()
                        }
                        refreshWeatherIfNeeded(force = latestWeather == null)
                    }
                }
            }
            cm?.registerNetworkCallback(req, cb)
            mapNetworkCallback = cb
        } catch (_: Throwable) {
        }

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
            if (!prefs.contains(KEY_WEATHER_USE_F)) {
                weatherUseFahrenheit = false
                renderWeatherUi()
            }
            lastLocation?.let { onLocationChanged(it) }
            refreshDrivingWidgetsUi()
            syncSettingsOverlayUi()
        }

        btnUnitMph.setOnClickListener {
            useMph = true
            prefs.edit().putBoolean(KEY_USE_MPH, true).apply()
            txtSpeedUnit.text = "mph"
            if (!prefs.contains(KEY_WEATHER_USE_F)) {
                weatherUseFahrenheit = true
                renderWeatherUi()
            }
            lastLocation?.let { onLocationChanged(it) }
            refreshDrivingWidgetsUi()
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

        btnCarTruck.setOnClickListener {
            carGraphic = "truck"
            prefs.edit().putString(KEY_CAR_GRAPHIC, "truck").apply()
            applyCarGraphic()
            syncSettingsOverlayUi()
        }

        btnCarSuv.setOnClickListener {
            carGraphic = "suv"
            prefs.edit().putString(KEY_CAR_GRAPHIC, "suv").apply()
            applyCarGraphic()
            syncSettingsOverlayUi()
        }

        btnCarFusion.setOnClickListener {
            carGraphic = "fusion"
            prefs.edit().putString(KEY_CAR_GRAPHIC, "fusion").apply()
            applyCarGraphic()
            syncSettingsOverlayUi()
        }

        carColorPresets.forEachIndexed { idx, preset ->
            carColorSwatches[idx].setOnClickListener {
                carColor = preset.id
                prefs.edit().putString(KEY_CAR_COLOR, preset.id).apply()
                applyCarGraphic()
                syncSettingsOverlayUi()
            }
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

    private fun baseCarDrawableRes(graphic: String): Int = when (graphic) {
        "fusion" -> R.drawable.bg_car_fusion_road
        "truck" -> R.drawable.bg_car_truck_road
        "suv" -> R.drawable.bg_car_suv_road
        else -> R.drawable.bg_car_generic_road
    }

    private fun maskCarDrawableRes(graphic: String): Int = when (graphic) {
        "fusion" -> R.drawable.mask_car_fusion_road
        "truck" -> R.drawable.mask_car_truck_road
        "suv" -> R.drawable.mask_car_suv_road
        else -> R.drawable.mask_car_generic_road
    }

    private fun renderTintedCarBitmap(graphic: String, colorHex: String): Bitmap? {
        return try {
            val opts = BitmapFactory.Options().apply {
                inSampleSize = 2
                inPreferredConfig = Bitmap.Config.ARGB_8888
            }
            val src = BitmapFactory.decodeResource(resources, baseCarDrawableRes(graphic), opts) ?: return null
            val rawMask = BitmapFactory.decodeResource(resources, maskCarDrawableRes(graphic)) ?: return src
            val mask = if (rawMask.width == src.width && rawMask.height == src.height) {
                rawMask
            } else {
                Bitmap.createScaledBitmap(rawMask, src.width, src.height, true).also {
                    if (rawMask != it) rawMask.recycle()
                }
            }

            val w = src.width
            val h = src.height
            val srcPixels = IntArray(w * h)
            val maskPixels = IntArray(w * h)
            src.getPixels(srcPixels, 0, w, 0, 0, w, h)
            mask.getPixels(maskPixels, 0, w, 0, 0, w, h)
            src.recycle()
            mask.recycle()

            val targetInt = Color.parseColor(colorHex)
            val tr = Color.red(targetInt) / 255.0
            val tg = Color.green(targetInt) / 255.0
            val tb = Color.blue(targetInt) / 255.0
            val targetLum = 0.299 * tr + 0.587 * tg + 0.114 * tb
            val isFusion = graphic == "fusion"

            for (i in srcPixels.indices) {
                val a = maskPixels[i] and 0xFF
                if (a == 0) continue
                val px = srcPixels[i]
                val sr = ((px shr 16) and 0xFF) / 255.0
                val sg = ((px shr 8) and 0xFF) / 255.0
                val sb = (px and 0xFF) / 255.0

                val lum = if (isFusion) {
                    val rawLum = 0.18 * sr + 0.30 * sg + 0.52 * sb
                    ((rawLum - 0.10) / 0.78).coerceIn(0.08, 1.0)
                } else {
                    val rawLum = 0.299 * sr + 0.587 * sg + 0.114 * sb
                    ((rawLum - 0.12) / 0.84).coerceIn(0.10, 1.0)
                }

                val shade = 0.16 + 1.12 * Math.pow(lum, 0.92)
                var nr = tr * shade
                var ng = tg * shade
                var nb = tb * shade

                if (lum > 0.74) {
                    val specT = (lum - 0.74) / 0.26
                    val specStrength = (if (targetLum < 0.22) 0.58 else 0.42) * Math.pow(specT, 1.5)
                    nr = nr * (1.0 - specStrength) + 0.94 * specStrength
                    ng = ng * (1.0 - specStrength) + 0.97 * specStrength
                    nb = nb * (1.0 - specStrength) + 1.00 * specStrength
                }

                if (lum < 0.35) {
                    val shadowT = ((0.35 - lum) / 0.35) * 0.22
                    nr = nr * (1.0 - shadowT) + 0.08 * shadowT
                    ng = ng * (1.0 - shadowT) + 0.22 * shadowT
                    nb = nb * (1.0 - shadowT) + 0.48 * shadowT
                }

                val alpha = a / 255.0
                val fr = (sr * (1.0 - alpha) + nr.coerceIn(0.0, 1.0) * alpha) * 255.0
                val fg = (sg * (1.0 - alpha) + ng.coerceIn(0.0, 1.0) * alpha) * 255.0
                val fb = (sb * (1.0 - alpha) + nb.coerceIn(0.0, 1.0) * alpha) * 255.0

                srcPixels[i] = (0xFF shl 24) or
                    (fr.toInt().coerceIn(0, 255) shl 16) or
                    (fg.toInt().coerceIn(0, 255) shl 8) or
                    fb.toInt().coerceIn(0, 255)
            }

            Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888).apply {
                setPixels(srcPixels, 0, w, 0, 0, w, h)
            }
        } catch (_: Throwable) {
            null
        }
    }

    private fun applyCarGraphic() {
        val graphic = carGraphic
        val colorId = carColor
        val preset = carColorPresets.firstOrNull { it.id == colorId }
        if (preset == null || preset.id == "default") {
            carRenderToken++
            imgCarRoad.setImageResource(baseCarDrawableRes(graphic))
            return
        }

        val cacheKey = "\$graphic:\$colorId"
        val existing = cachedCarBitmap
        if (cacheKey == cachedCarBitmapKey && existing != null && !existing.isRecycled) {
            imgCarRoad.setImageBitmap(existing)
            return
        }

        val token = ++carRenderToken
        uiScope.launch(Dispatchers.Default) {
            val bmp = renderTintedCarBitmap(graphic, preset.hex)
            runOnUiThread {
                if (token != carRenderToken) {
                    bmp?.recycle()
                    return@runOnUiThread
                }
                if (bmp != null) {
                    cachedCarBitmapKey = cacheKey
                    cachedCarBitmap = bmp
                    imgCarRoad.setImageBitmap(bmp)
                } else {
                    imgCarRoad.setImageResource(baseCarDrawableRes(graphic))
                }
            }
        }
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
        stylePillButton(btnCarGeneric, carGraphic != "fusion" && carGraphic != "truck" && carGraphic != "suv")
        stylePillButton(btnCarTruck, carGraphic == "truck")
        stylePillButton(btnCarSuv, carGraphic == "suv")
        stylePillButton(btnCarFusion, carGraphic == "fusion")

        val activeCarColor = carColorPresets.firstOrNull { it.id == carColor } ?: carColorPresets[0]
        txtCarColorLabel.text = activeCarColor.name
        carColorPresets.forEachIndexed { idx, preset ->
            val isSelected = activeCarColor.id == preset.id
            val strokePx = ((if (isSelected) 3f else 1.5f) * density).toInt()
            val strokeColor = Color.parseColor(if (isSelected) "#FFFFFF" else "#66FFFFFF")
            val bg = if (preset.id == "default") {
                GradientDrawable(
                    GradientDrawable.Orientation.TL_BR,
                    intArrayOf(Color.parseColor("#E2E8F0"), Color.parseColor("#1E5EFF"))
                ).apply {
                    shape = GradientDrawable.OVAL
                    setStroke(strokePx, strokeColor)
                }
            } else {
                GradientDrawable().apply {
                    shape = GradientDrawable.OVAL
                    setColor(Color.parseColor(preset.hex))
                    setStroke(strokePx, strokeColor)
                }
            }
            carColorSwatches[idx].background = bg
            carColorSwatches[idx].scaleX = if (isSelected) 1.12f else 1.0f
            carColorSwatches[idx].scaleY = if (isSelected) 1.12f else 1.0f
        }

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
        weatherCard.background = makeGlassCard(18f)
        widgetP2TopCard.background = makeGlassCard(18f)
        widgetP2BottomCard.background = makeGlassCard(18f)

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
        btMusicVisualizer.setAccentColor(Color.parseColor(preset.accent))
        val accentInt = Color.parseColor(preset.accent)
        compassWidgetBindings.values.forEach { it.dialView.setAccentColor(accentInt) }

        val overlayBg = withHexAlpha("F4", preset.background)
        launcherSettingsOverlay.setBackgroundColor(overlayBg)
        materialIconPickerOverlay.setBackgroundColor(overlayBg)
        appDrawerOverlay.setBackgroundColor(Color.parseColor(preset.background))
        phoneOverlay.setBackgroundColor(Color.parseColor(preset.background))
        btMusicOverlay.background = GradientDrawable(
            GradientDrawable.Orientation.TL_BR,
            intArrayOf(
                Color.parseColor(preset.bgStart),
                Color.parseColor(preset.background),
                Color.parseColor(preset.bgEnd)
            )
        )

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
        phoneDialerDisplayCard.background = makeSettingsCard()
        btMusicVisualCard.background = GradientDrawable(
            GradientDrawable.Orientation.TL_BR,
            intArrayOf(
                Color.parseColor(preset.accentSoft),
                Color.parseColor(preset.surfaceAlt)
            )
        ).apply {
            cornerRadius = 24f * density
            setStroke((1f * density).toInt(), withHexAlpha("44", preset.border))
        }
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
        if (currentPkg == PHONE_DIALER_SENTINEL) return "phone"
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
                        if (appDrawerOverlay.visibility == View.VISIBLE) {
                            appDrawerOverlay.visibility = View.GONE
                        } else {
                            refreshAppDrawerApps()
                            appDrawerOverlay.visibility = View.VISIBLE
                        }
                    }
                    currentPkg == LAUNCHER_SETTINGS_SENTINEL -> showLauncherSettingsDialog()
                    currentPkg == PHONE_DIALER_SENTINEL -> openPhoneOverlay()
                    currentPkg == BT_MUSIC_SENTINEL -> openBtMusicOverlay()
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
                        if (chosen == DRAWER_SENTINEL ||
                            chosen == LAUNCHER_SETTINGS_SENTINEL ||
                            chosen == PHONE_DIALER_SENTINEL ||
                            chosen == BT_MUSIC_SENTINEL
                        ) {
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
            if (pkg == PHONE_DIALER_SENTINEL) {
                btn.imageTintList = null
                btn.setImageResource(R.drawable.ic_dock_phone)
                return
            }
            if (pkg == BT_MUSIC_SENTINEL) {
                btn.imageTintList = null
                btn.setImageResource(R.drawable.ic_dock_music)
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
        if (pkg == PHONE_DIALER_SENTINEL) {
            btn.imageTintList = null
            btn.setImageResource(R.drawable.ic_dock_phone)
            return
        }
        if (pkg == BT_MUSIC_SENTINEL) {
            btn.imageTintList = null
            btn.setImageResource(R.drawable.ic_dock_music)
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
        val installed = queryLaunchableApps()

        val labels = mutableListOf<String>()
        val targets = mutableListOf<String>()
        if (includeDrawer) {
            labels.add("All Apps Drawer (Built-In)")
            targets.add(DRAWER_SENTINEL)
            labels.add("Phone Dialer & Book (Built-In)")
            targets.add(PHONE_DIALER_SENTINEL)
            labels.add("BT Music Player (Built-In)")
            targets.add(BT_MUSIC_SENTINEL)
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

    private fun launchBtMusicPlayer(keepInBackground: Boolean = false) {
        val btMusic = findBtMusicActivity()
        if (btMusic != null) {
            launchComponent(
                btMusic.activityInfo.packageName,
                btMusic.activityInfo.name,
                keepInBackground = keepInBackground,
                returnDelayMs = 1350L
            )
            if (keepInBackground) {
                bgSwitchHandler.postDelayed({
                    if (!MediaMonitorService.currentBtState.isPlaying) {
                        MediaMonitorService.sendBtMediaAction(this, KeyEvent.KEYCODE_MEDIA_PLAY)
                    }
                }, 750L)
            }
            return
        }
        // Fallback: start A2DP playback directly in the background via BT media key
        MediaMonitorService.sendBtMediaAction(this, KeyEvent.KEYCODE_MEDIA_PLAY)
    }

    private fun launchComponent(
        pkg: String,
        cls: String,
        keepInBackground: Boolean = false,
        returnDelayMs: Long = 650L
    ) {
        if (!keepInBackground) {
            cancelPendingReturnHome(clearWindow = true)
        }
        val intent = Intent(Intent.ACTION_MAIN).apply {
            addCategory(Intent.CATEGORY_LAUNCHER)
            component = ComponentName(pkg, cls)
            addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_RESET_TASK_IF_NEEDED)
        }
        try {
            startActivity(intent)
            if (keepInBackground) {
                @Suppress("DEPRECATION")
                overridePendingTransition(0, 0)
                scheduleReturnHomeAfterBackgroundSwitch(returnDelayMs)
            }
        } catch (_: Exception) {
            launchPackage(pkg, keepInBackground = keepInBackground, returnDelayMs = returnDelayMs)
        }
    }

    private fun launchPackage(
        target: String,
        keepInBackground: Boolean = false,
        returnDelayMs: Long = 650L
    ) {
        if (!keepInBackground) {
            cancelPendingReturnHome(clearWindow = true)
        }
        if (target == BT_MUSIC_SENTINEL) {
            if (keepInBackground) {
                launchBtMusicPlayer(keepInBackground = true)
            } else {
                openBtMusicOverlay()
            }
            return
        }
        if (target == LAUNCHER_SETTINGS_SENTINEL) {
            showLauncherSettingsDialog()
            return
        }
        if (target == PHONE_DIALER_SENTINEL) {
            openPhoneOverlay()
            return
        }
        if (target.contains('/')) {
            val parts = target.split('/', limit = 2)
            launchComponent(parts[0], parts[1], keepInBackground = keepInBackground, returnDelayMs = returnDelayMs)
            return
        }
        val intent = packageManager.getLaunchIntentForPackage(target) ?: return
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        try {
            startActivity(intent)
            if (keepInBackground) {
                @Suppress("DEPRECATION")
                overridePendingTransition(0, 0)
                scheduleReturnHomeAfterBackgroundSwitch(returnDelayMs)
            }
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

    private fun setupHomePager() {
        pageWidgets.visibility = View.VISIBLE
        homePagerContainer.post {
            applyHomePageTranslation(currentHomePage, animate = false)
        }
        findViewById<View>(R.id.pageDot0Btn).setOnClickListener {
            setHomePage(0, animate = true)
        }
        findViewById<View>(R.id.pageDot1Btn).setOnClickListener {
            setHomePage(1, animate = true)
        }
        updatePageIndicatorDots()
    }

    private fun updatePageIndicatorDots() {
        val density = resources.displayMetrics.density
        val activeW = (22f * density).toInt()
        val inactiveW = (7f * density).toInt()
        val dotH = (7f * density).toInt()
        pageDot0.setBackgroundResource(
            if (currentHomePage == 0) R.drawable.bg_page_dot_active else R.drawable.bg_page_dot_inactive
        )
        pageDot0.layoutParams = (pageDot0.layoutParams as LinearLayout.LayoutParams).apply {
            width = if (currentHomePage == 0) activeW else inactiveW
            height = dotH
        }
        pageDot1.setBackgroundResource(
            if (currentHomePage == 1) R.drawable.bg_page_dot_active else R.drawable.bg_page_dot_inactive
        )
        pageDot1.layoutParams = (pageDot1.layoutParams as LinearLayout.LayoutParams).apply {
            width = if (currentHomePage == 1) activeW else inactiveW
            height = dotH
        }
    }

    private fun applyHomePageTranslation(page: Int, animate: Boolean) {
        val width = homePagerContainer.width.takeIf { it > 0 }?.toFloat()
            ?: resources.displayMetrics.widthPixels.toFloat()
        val targetMainX = if (page == 0) 0f else -width
        val targetWidgetsX = if (page == 0) width else 0f
        if (animate) {
            pageMainHome.animate().translationX(targetMainX).setDuration(200L).start()
            pageWidgets.animate().translationX(targetWidgetsX).setDuration(200L).start()
        } else {
            pageMainHome.animate().cancel()
            pageWidgets.animate().cancel()
            pageMainHome.translationX = targetMainX
            pageWidgets.translationX = targetWidgetsX
        }
    }

    private fun setHomePage(page: Int, animate: Boolean) {
        currentHomePage = page.coerceIn(0, 1)
        applyHomePageTranslation(currentHomePage, animate)
        updatePageIndicatorDots()
        if (currentHomePage == 1) {
            refreshWeatherIfNeeded(force = false)
        }
    }

    private fun isPointInsideView(view: View, rawX: Float, rawY: Float): Boolean {
        if (view.visibility != View.VISIBLE) return false
        val loc = IntArray(2)
        view.getLocationOnScreen(loc)
        return rawX >= loc[0] && rawX <= loc[0] + view.width &&
            rawY >= loc[1] && rawY <= loc[1] + view.height
    }

    override fun dispatchTouchEvent(ev: MotionEvent): Boolean {
        val overlayOpen = appDrawerOverlay.visibility == View.VISIBLE ||
            launcherSettingsOverlay.visibility == View.VISIBLE ||
            materialIconPickerOverlay.visibility == View.VISIBLE ||
            phoneOverlay.visibility == View.VISIBLE ||
            btMusicOverlay.visibility == View.VISIBLE

        if (overlayOpen) {
            pagerTracking = false
            isSwipingHomePages = false
            return super.dispatchTouchEvent(ev)
        }

        val touchSlop = ViewConfiguration.get(this).scaledTouchSlop
        when (ev.actionMasked) {
            MotionEvent.ACTION_DOWN -> {
                pagerDownX = ev.rawX
                pagerDownY = ev.rawY
                isSwipingHomePages = false
                val insidePager = isPointInsideView(homePagerContainer, ev.rawX, ev.rawY)
                val insideActiveMap = currentHomePage == 0 && showMapCard &&
                    isPointInsideView(mapView, ev.rawX, ev.rawY)
                pagerTracking = insidePager && !insideActiveMap
            }
            MotionEvent.ACTION_MOVE -> {
                if (pagerTracking) {
                    val dx = ev.rawX - pagerDownX
                    val dy = ev.rawY - pagerDownY
                    if (!isSwipingHomePages && abs(dx) > touchSlop * 1.4f && abs(dx) > abs(dy) * 1.5f) {
                        isSwipingHomePages = true
                        val cancelEv = MotionEvent.obtain(ev)
                        cancelEv.action = MotionEvent.ACTION_CANCEL
                        super.dispatchTouchEvent(cancelEv)
                        cancelEv.recycle()
                    }
                    if (isSwipingHomePages) {
                        val w = homePagerContainer.width.takeIf { it > 0 }?.toFloat()
                            ?: resources.displayMetrics.widthPixels.toFloat()
                        val baseMain = if (currentHomePage == 0) 0f else -w
                        val clampedMain = (baseMain + dx).coerceIn(-w * 1.08f, w * 0.08f)
                        pageMainHome.animate().cancel()
                        pageWidgets.animate().cancel()
                        pageMainHome.translationX = clampedMain
                        pageWidgets.translationX = clampedMain + w
                        return true
                    }
                }
            }
            MotionEvent.ACTION_UP, MotionEvent.ACTION_CANCEL -> {
                if (isSwipingHomePages) {
                    val dx = ev.rawX - pagerDownX
                    val w = homePagerContainer.width.takeIf { it > 0 }?.toFloat()
                        ?: resources.displayMetrics.widthPixels.toFloat()
                    val threshold = w * 0.18f
                    val nextPage = when {
                        currentHomePage == 0 && dx < -threshold -> 1
                        currentHomePage == 1 && dx > threshold -> 0
                        else -> currentHomePage
                    }
                    isSwipingHomePages = false
                    pagerTracking = false
                    setHomePage(nextPage, animate = true)
                    return true
                }
                pagerTracking = false
            }
        }
        return super.dispatchTouchEvent(ev)
    }

    private fun setupWeatherCard() {
        latestWeather = WeatherService.loadCached(this)
        renderWeatherUi()

        btnWeatherUnitToggle.setOnClickListener {
            weatherUseFahrenheit = !weatherUseFahrenheit
            getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
                .edit()
                .putBoolean(KEY_WEATHER_USE_F, weatherUseFahrenheit)
                .apply()
            renderWeatherUi()
        }

        btnWeatherRefresh.setOnClickListener {
            refreshWeatherIfNeeded(force = true)
        }
    }

    private fun resolveBestCoordinates(): Pair<Double, Double>? {
        lastLocation?.let { return Pair(it.latitude, it.longitude) }
        val prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val lat = prefs.getString(KEY_LAST_LAT, null)?.toDoubleOrNull()
        val lon = prefs.getString(KEY_LAST_LON, null)?.toDoubleOrNull()
        if (lat != null && lon != null) return Pair(lat, lon)
        latestWeather?.let {
            if (it.latitude != 0.0 || it.longitude != 0.0) {
                return Pair(it.latitude, it.longitude)
            }
        }
        return null
    }

    private fun refreshWeatherIfNeeded(force: Boolean) {
        if (isWeatherLoading) return
        val coords = resolveBestCoordinates()
        if (coords == null) {
            if (force) {
                Toast.makeText(this, "Waiting for GPS lock to fetch local weather", Toast.LENGTH_SHORT).show()
            }
            renderWeatherUi()
            return
        }
        val (lat, lon) = coords
        val now = System.currentTimeMillis()
        val cacheAgeMs = latestWeather?.let { now - it.fetchedAtMs } ?: Long.MAX_VALUE
        val movedKm = if (!lastWeatherFetchLat.isNaN() && !lastWeatherFetchLon.isNaN()) {
            WeatherService.distanceKm(lastWeatherFetchLat, lastWeatherFetchLon, lat, lon)
        } else {
            Double.MAX_VALUE
        }
        if (!force && cacheAgeMs < 30L * 60_000L && movedKm < 10.0) {
            renderWeatherUi()
            return
        }

        isWeatherLoading = true
        btnWeatherRefresh.alpha = 0.45f
        txtWeatherUpdated.text = "Updating forecast..."
        uiScope.launch(Dispatchers.IO) {
            val fresh = WeatherService.fetchLive(applicationContext, lat, lon)
            runOnUiThread {
                isWeatherLoading = false
                btnWeatherRefresh.alpha = 1f
                if (fresh != null) {
                    latestWeather = fresh
                    lastWeatherFetchMs = System.currentTimeMillis()
                    lastWeatherFetchLat = lat
                    lastWeatherFetchLon = lon
                    renderWeatherUi()
                } else {
                    renderWeatherUi(offlineFallback = true)
                }
            }
        }
    }

    private fun renderWeatherUi(offlineFallback: Boolean = false) {
        btnWeatherUnitToggle.text = if (weatherUseFahrenheit) "°F" else "°C"
        val snap = latestWeather
        if (snap == null) {
            txtWeatherLocation.text = "Local Weather"
            txtWeatherTemp.text = "--°"
            imgWeatherIcon.setImageResource(R.drawable.ic_weather_partly_cloudy)
            txtWeatherCondition.text = if (offlineFallback) "Offline" else "Waiting for GPS"
            txtWeatherHighLow.text = "H --  ·  L --"
            txtWeatherMetrics.text = "Feels --  ·  Humidity --%  ·  Wind --"
            txtWeatherUpdated.text = if (offlineFallback) {
                "Connect Wi-Fi or hotspot and tap refresh"
            } else {
                "Auto-updates once GPS & internet connect"
            }
            for (i in 0..3) {
                hourTimeViews[i].text = "--"
                hourTempViews[i].text = "--°"
                hourPopViews[i].text = ""
                hourIconViews[i].setImageResource(R.drawable.ic_weather_partly_cloudy)
            }
            return
        }

        txtWeatherLocation.text = snap.locationLabel
        txtWeatherTemp.text = WeatherService.formatTemp(snap.temperatureC, weatherUseFahrenheit)
        imgWeatherIcon.setImageResource(WeatherService.iconResForCode(snap.weatherCode))
        txtWeatherCondition.text = WeatherService.conditionLabel(snap.weatherCode)
        val hi = WeatherService.formatTemp(snap.highC, weatherUseFahrenheit)
        val lo = WeatherService.formatTemp(snap.lowC, weatherUseFahrenheit)
        txtWeatherHighLow.text = "H \$hi  ·  L \$lo"
        val feels = WeatherService.formatTemp(snap.feelsLikeC, weatherUseFahrenheit)
        val wind = WeatherService.formatWind(snap.windKmh, weatherUseFahrenheit)
        txtWeatherMetrics.text = "Feels \$feels  ·  Humidity \${snap.humidityPct}%  ·  Wind \$wind"
        val age = WeatherService.formatAge(snap.fetchedAtMs)
        txtWeatherUpdated.text = if (offlineFallback && age.isNotEmpty()) {
            "\$age  ·  Offline"
        } else {
            age.ifEmpty { "Live GPS Weather" }
        }

        for (i in 0..3) {
            val slot = snap.hourly.getOrNull(i)
            if (slot != null) {
                hourTimeViews[i].text = slot.timeLabel
                hourIconViews[i].setImageResource(WeatherService.iconResForCode(slot.weatherCode))
                hourTempViews[i].text = WeatherService.formatTemp(slot.tempC, weatherUseFahrenheit)
                hourPopViews[i].text = if (slot.precipChance >= 10) "\${slot.precipChance}%" else ""
            } else {
                hourTimeViews[i].text = "--"
                hourTempViews[i].text = "--°"
                hourPopViews[i].text = ""
            }
        }
    }

    private fun prefKeyForWidgetSlot(slotKey: String): String = when (slotKey) {
        SLOT_P2_TOP -> KEY_BOUND_WIDGET_P2_TOP
        SLOT_P2_BOTTOM -> KEY_BOUND_WIDGET_P2_BOTTOM
        else -> KEY_BOUND_WIDGET_ID
    }

    private fun builtinPrefKeyForWidgetSlot(slotKey: String): String = when (slotKey) {
        SLOT_P2_TOP -> KEY_BUILTIN_WIDGET_P2_TOP
        SLOT_P2_BOTTOM -> KEY_BUILTIN_WIDGET_P2_BOTTOM
        else -> ""
    }

    private fun containerForWidgetSlot(slotKey: String): FrameLayout = when (slotKey) {
        SLOT_P2_TOP -> widgetP2TopContainer
        SLOT_P2_BOTTOM -> widgetP2BottomContainer
        else -> widgetContainer
    }

    private fun updatePage2WidgetSlotUi(slotKey: String, hasWidget: Boolean) {
        when (slotKey) {
            SLOT_P2_TOP -> {
                widgetP2TopEmpty.visibility = if (hasWidget) View.GONE else View.VISIBLE
                btnWidgetP2TopManage.visibility = if (hasWidget) View.VISIBLE else View.GONE
            }
            SLOT_P2_BOTTOM -> {
                widgetP2BottomEmpty.visibility = if (hasWidget) View.GONE else View.VISIBLE
                btnWidgetP2BottomManage.visibility = if (hasWidget) View.VISIBLE else View.GONE
            }
        }
    }

    private fun persistTripStats() {
        lastTripSaveMs = System.currentTimeMillis()
        getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
            .edit()
            .putFloat(KEY_TRIP_DISTANCE_M, tripDistanceMeters.toFloat())
            .putLong(KEY_TRIP_SECONDS, tripDriveSeconds)
            .putFloat(KEY_TRIP_MAX_MPS, tripMaxSpeedMps)
            .apply()
    }

    private fun resetTripComputer() {
        tripDistanceMeters = 0.0
        tripDriveSeconds = 0L
        tripMaxSpeedMps = 0f
        lastTripLocation = lastLocation
        lastTripMovingAtMs = 0L
        persistTripStats()
        refreshDrivingWidgetsUi()
        Toast.makeText(this, "Trip computer reset", Toast.LENGTH_SHORT).show()
    }

    private fun formatTripDuration(totalSec: Long): String {
        val safe = totalSec.coerceAtLeast(0L)
        val hours = safe / 3600L
        val mins = (safe % 3600L) / 60L
        val secs = safe % 60L
        return if (hours > 0L) {
            String.format(Locale.US, "%d:%02d", hours, mins)
        } else {
            String.format(Locale.US, "%02d:%02d", mins, secs)
        }
    }

    private fun cardinalForBearing(deg: Float): Pair<String, String> {
        val norm = ((deg % 360f) + 360f) % 360f
        val idx = ((norm + 22.5f) / 45f).toInt() % 8
        return when (idx) {
            0 -> "N" to "North"
            1 -> "NE" to "Northeast"
            2 -> "E" to "East"
            3 -> "SE" to "Southeast"
            4 -> "S" to "South"
            5 -> "SW" to "Southwest"
            6 -> "W" to "West"
            else -> "NW" to "Northwest"
        }
    }

    private fun refreshDrivingWidgetsUi() {
        val distVal = if (useMph) tripDistanceMeters / 1609.344 else tripDistanceMeters / 1000.0
        val distText = if (distVal >= 100.0) {
            String.format(Locale.US, "%.0f", distVal)
        } else {
            String.format(Locale.US, "%.1f", distVal)
        }
        val distUnit = if (useMph) "mi" else "km"
        val spdUnit = if (useMph) "mph" else "km/h"
        val avgMps = if (tripDriveSeconds > 0L && tripDistanceMeters > 0.0) {
            tripDistanceMeters / tripDriveSeconds.toDouble()
        } else {
            0.0
        }
        val avgSpd = (if (useMph) avgMps * 2.23694 else avgMps * 3.6).roundToInt()
        val maxSpd = (if (useMph) tripMaxSpeedMps * 2.23694f else tripMaxSpeedMps * 3.6f).roundToInt()
        val timeText = formatTripDuration(tripDriveSeconds)

        for (refs in tripWidgetBindings.values) {
            refs.txtDistance.text = distText
            refs.txtDistanceUnit.text = distUnit
            refs.txtTime.text = timeText
            refs.txtAvg.text = avgSpd.toString()
            refs.txtAvgUnit.text = spdUnit
            refs.txtMax.text = maxSpd.toString()
            refs.txtMaxUnit.text = spdUnit
        }

        val (shortDir, fullDir) = cardinalForBearing(lastCompassBearing)
        val degInt = (((lastCompassBearing % 360f) + 360f) % 360f).roundToInt() % 360
        val degStr = String.format(Locale.US, "%03d°", degInt)
        val elevValue = if (!lastAltitudeMeters.isNaN()) {
            val v = if (useMph) lastAltitudeMeters * 3.28084 else lastAltitudeMeters
            v.roundToInt().toString()
        } else {
            "--"
        }
        val elevUnit = if (useMph) "ft" else "m"
        val statusText = when {
            hasCompassBearing && !lastGpsAccuracyM.isNaN() ->
                "GPS Lock · ±\${lastGpsAccuracyM.roundToInt()}m"
            hasCompassBearing -> "GPS Heading Active"
            lastLocation != null -> "Drive to lock heading"
            else -> "Waiting for GPS"
        }

        for (refs in compassWidgetBindings.values) {
            refs.dialView.setBearing(lastCompassBearing, hasCompassBearing)
            refs.txtCardinal.text = if (hasCompassBearing) shortDir else "--"
            refs.txtHeadingDetail.text = if (hasCompassBearing) "\$fullDir  ·  \$degStr" else "Heading  ·  ---°"
            refs.txtGpsStatus.text = statusText
            refs.txtElevation.text = elevValue
            refs.txtElevationUnit.text = elevUnit
        }
    }

    private fun createTripComputerWidgetView(slotKey: String): View {
        val density = resources.displayMetrics.density
        val dp = { v: Int -> (v * density).roundToInt() }

        val root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding(dp(16), dp(10), dp(16), dp(12))
            layoutParams = FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            )
        }

        val headerRow = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            layoutParams = LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.WRAP_CONTENT
            ).apply {
                bottomMargin = dp(10)
                marginEnd = dp(36)
            }
        }

        val titleView = TextView(this).apply {
            text = "GPS TRIP COMPUTER"
            setTextColor(Color.argb(200, 255, 255, 255))
            textSize = 13f
            typeface = Typeface.create(Typeface.MONOSPACE, Typeface.BOLD)
            layoutParams = LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f)
        }

        val btnReset = TextView(this).apply {
            text = "Reset"
            setTextColor(Color.WHITE)
            textSize = 13f
            typeface = Typeface.DEFAULT_BOLD
            gravity = Gravity.CENTER
            setPadding(dp(14), dp(6), dp(14), dp(6))
            setBackgroundResource(R.drawable.bg_pill_inactive)
            isClickable = true
            isFocusable = true
            setOnClickListener { resetTripComputer() }
        }
        headerRow.addView(titleView)
        headerRow.addView(btnReset)
        root.addView(headerRow)

        val metricsRow = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            layoutParams = LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                0,
                1f
            )
        }

        fun makeMetricCol(label: String, initialValue: String, initialUnit: String): Triple<LinearLayout, TextView, TextView> {
            val col = LinearLayout(this).apply {
                orientation = LinearLayout.VERTICAL
                gravity = Gravity.CENTER
                layoutParams = LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f)
            }
            val lbl = TextView(this).apply {
                text = label
                setTextColor(Color.argb(170, 255, 255, 255))
                textSize = 11f
                typeface = Typeface.create(Typeface.MONOSPACE, Typeface.BOLD)
                gravity = Gravity.CENTER
            }
            val valTv = TextView(this).apply {
                text = initialValue
                setTextColor(Color.WHITE)
                textSize = 32f
                typeface = Typeface.DEFAULT_BOLD
                gravity = Gravity.CENTER
                maxLines = 1
                ellipsize = TextUtils.TruncateAt.END
            }
            val unitTv = TextView(this).apply {
                text = initialUnit
                setTextColor(Color.argb(195, 255, 255, 255))
                textSize = 13f
                gravity = Gravity.CENTER
            }
            col.addView(lbl)
            col.addView(valTv)
            col.addView(unitTv)
            return Triple(col, valTv, unitTv)
        }

        fun makeDivider(): View = View(this).apply {
            setBackgroundColor(Color.argb(46, 255, 255, 255))
            layoutParams = LinearLayout.LayoutParams(dp(1), dp(58)).apply {
                marginStart = dp(4)
                marginEnd = dp(4)
            }
        }

        val (colDist, txtDist, txtDistUnit) = makeMetricCol("DISTANCE", "0.0", if (useMph) "mi" else "km")
        val (colTime, txtTime, txtTimeUnit) = makeMetricCol("DRIVE TIME", "00:00", "mm:ss")
        val (colAvg, txtAvg, txtAvgUnit) = makeMetricCol("AVG SPEED", "0", if (useMph) "mph" else "km/h")
        val (colMax, txtMax, txtMaxUnit) = makeMetricCol("MAX SPEED", "0", if (useMph) "mph" else "km/h")
        txtTimeUnit.text = "active"

        metricsRow.addView(colDist)
        metricsRow.addView(makeDivider())
        metricsRow.addView(colTime)
        metricsRow.addView(makeDivider())
        metricsRow.addView(colAvg)
        metricsRow.addView(makeDivider())
        metricsRow.addView(colMax)
        root.addView(metricsRow)

        tripWidgetBindings[slotKey] = TripWidgetRefs(
            txtDistance = txtDist,
            txtDistanceUnit = txtDistUnit,
            txtTime = txtTime,
            txtAvg = txtAvg,
            txtAvgUnit = txtAvgUnit,
            txtMax = txtMax,
            txtMaxUnit = txtMaxUnit
        )
        return root
    }

    private fun createCompassWidgetView(slotKey: String): View {
        val density = resources.displayMetrics.density
        val dp = { v: Int -> (v * density).roundToInt() }

        val root = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding(dp(18), dp(10), dp(42), dp(10))
            layoutParams = FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            )
        }

        val activePreset = themePresets.firstOrNull { it.id == currentThemeId } ?: themePresets.first()
        val dial = CompassDialView(this).apply {
            setAccentColor(Color.parseColor(activePreset.accent))
            layoutParams = LinearLayout.LayoutParams(dp(134), dp(134)).apply {
                marginEnd = dp(20)
            }
        }
        root.addView(dial)

        val midCol = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER_VERTICAL
            layoutParams = LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1.3f)
        }
        val lblCompass = TextView(this).apply {
            text = "GPS COMPASS"
            setTextColor(Color.argb(180, 255, 255, 255))
            textSize = 12f
            typeface = Typeface.create(Typeface.MONOSPACE, Typeface.BOLD)
        }
        val txtCardinal = TextView(this).apply {
            text = "--"
            setTextColor(Color.WHITE)
            textSize = 44f
            typeface = Typeface.DEFAULT_BOLD
            includeFontPadding = false
        }
        val txtDetail = TextView(this).apply {
            text = "Heading  ·  ---°"
            setTextColor(Color.argb(230, 255, 255, 255))
            textSize = 17f
            typeface = Typeface.DEFAULT_BOLD
            maxLines = 1
            ellipsize = TextUtils.TruncateAt.END
        }
        val txtStatus = TextView(this).apply {
            text = "Waiting for GPS"
            setTextColor(Color.argb(175, 255, 255, 255))
            textSize = 13f
            maxLines = 1
            ellipsize = TextUtils.TruncateAt.END
        }
        midCol.addView(lblCompass)
        midCol.addView(txtCardinal)
        midCol.addView(txtDetail)
        midCol.addView(txtStatus)
        root.addView(midCol)

        val divider = View(this).apply {
            setBackgroundColor(Color.argb(46, 255, 255, 255))
            layoutParams = LinearLayout.LayoutParams(dp(1), dp(82)).apply {
                marginStart = dp(12)
                marginEnd = dp(18)
            }
        }
        root.addView(divider)

        val elevCol = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER_HORIZONTAL
            layoutParams = LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 0.75f)
        }
        val lblElev = TextView(this).apply {
            text = "ELEVATION"
            setTextColor(Color.argb(180, 255, 255, 255))
            textSize = 11f
            typeface = Typeface.create(Typeface.MONOSPACE, Typeface.BOLD)
            gravity = Gravity.CENTER
        }
        val txtElev = TextView(this).apply {
            text = "--"
            setTextColor(Color.WHITE)
            textSize = 34f
            typeface = Typeface.DEFAULT_BOLD
            gravity = Gravity.CENTER
            maxLines = 1
        }
        val txtElevUnit = TextView(this).apply {
            text = if (useMph) "ft" else "m"
            setTextColor(Color.argb(200, 255, 255, 255))
            textSize = 14f
            gravity = Gravity.CENTER
        }
        elevCol.addView(lblElev)
        elevCol.addView(txtElev)
        elevCol.addView(txtElevUnit)
        root.addView(elevCol)

        compassWidgetBindings[slotKey] = CompassWidgetRefs(
            dialView = dial,
            txtCardinal = txtCardinal,
            txtHeadingDetail = txtDetail,
            txtGpsStatus = txtStatus,
            txtElevation = txtElev,
            txtElevationUnit = txtElevUnit
        )
        return root
    }

    private fun mountBuiltinWidgetForSlot(slotKey: String, builtinType: String) {
        val prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val prefKey = prefKeyForWidgetSlot(slotKey)
        val oldId = prefs.getInt(prefKey, -1)
        if (oldId != -1) {
            try { appWidgetHost.deleteAppWidgetId(oldId) } catch (_: Throwable) {}
        }
        tripWidgetBindings.remove(slotKey)
        compassWidgetBindings.remove(slotKey)

        val builtinKey = builtinPrefKeyForWidgetSlot(slotKey)
        val editor = prefs.edit().remove(prefKey)
        if (builtinKey.isNotEmpty()) {
            editor.putString(builtinKey, builtinType)
        }
        editor.apply()

        val targetContainer = containerForWidgetSlot(slotKey)
        targetContainer.removeAllViews()
        val view = when (builtinType) {
            BUILTIN_WIDGET_TRIP -> createTripComputerWidgetView(slotKey)
            BUILTIN_WIDGET_COMPASS -> createCompassWidgetView(slotKey)
            else -> return
        }
        targetContainer.addView(view)
        updatePage2WidgetSlotUi(slotKey, hasWidget = true)
        refreshDrivingWidgetsUi()
    }

    private fun launchWidgetPickerForSlot(slotKey: String) {
        pendingWidgetSlotKey = slotKey
        val appWidgetId = appWidgetHost.allocateAppWidgetId()
        val pickIntent = Intent(AppWidgetManager.ACTION_APPWIDGET_PICK).apply {
            putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, appWidgetId)
        }
        try {
            @Suppress("DEPRECATION")
            startActivityForResult(pickIntent, REQ_PICK_APPWIDGET)
        } catch (_: Throwable) {
            appWidgetHost.deleteAppWidgetId(appWidgetId)
        }
    }

    private fun clearWidgetSlot(slotKey: String) {
        val prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val prefKey = prefKeyForWidgetSlot(slotKey)
        val oldId = prefs.getInt(prefKey, -1)
        if (oldId != -1) {
            try { appWidgetHost.deleteAppWidgetId(oldId) } catch (_: Throwable) {}
        }
        tripWidgetBindings.remove(slotKey)
        compassWidgetBindings.remove(slotKey)
        val builtinKey = builtinPrefKeyForWidgetSlot(slotKey)
        val editor = prefs.edit().remove(prefKey)
        if (builtinKey.isNotEmpty()) {
            editor.remove(builtinKey)
        }
        editor.apply()
        containerForWidgetSlot(slotKey).removeAllViews()
        updatePage2WidgetSlotUi(slotKey, hasWidget = false)
    }

    private fun showManageWidgetDialog(slotKey: String, slotTitle: String) {
        val prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val existingId = prefs.getInt(prefKeyForWidgetSlot(slotKey), -1)
        val hasAppWidget = existingId != -1 && appWidgetManager.getAppWidgetInfo(existingId) != null

        if (slotKey == SLOT_MIDDLE) {
            if (!hasAppWidget) {
                launchWidgetPickerForSlot(slotKey)
                return
            }
            AlertDialog.Builder(this)
                .setTitle(slotTitle)
                .setItems(arrayOf("Replace Android Widget", "Remove Widget")) { _, which ->
                    if (which == 0) {
                        launchWidgetPickerForSlot(slotKey)
                    } else {
                        clearWidgetSlot(slotKey)
                    }
                }
                .setNegativeButton("Cancel", null)
                .show()
            return
        }

        val builtinKey = builtinPrefKeyForWidgetSlot(slotKey)
        val hasBuiltin = builtinKey.isNotEmpty() && !prefs.getString(builtinKey, "").isNullOrBlank()
        val items = mutableListOf(
            "GPS Trip Computer (Built-In)",
            "GPS Compass & Elevation (Built-In)",
            "Android App Widget..."
        )
        if (hasAppWidget || hasBuiltin) {
            items.add("Remove Widget")
        }

        AlertDialog.Builder(this)
            .setTitle(slotTitle)
            .setItems(items.toTypedArray()) { _, which ->
                when (which) {
                    0 -> mountBuiltinWidgetForSlot(slotKey, BUILTIN_WIDGET_TRIP)
                    1 -> mountBuiltinWidgetForSlot(slotKey, BUILTIN_WIDGET_COMPASS)
                    2 -> launchWidgetPickerForSlot(slotKey)
                    3 -> clearWidgetSlot(slotKey)
                }
            }
            .setNegativeButton("Cancel", null)
            .show()
    }

    private fun setupWidgetHost() {
        val prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        for (slotKey in listOf(SLOT_MIDDLE, SLOT_P2_TOP, SLOT_P2_BOTTOM)) {
            val builtinKey = builtinPrefKeyForWidgetSlot(slotKey)
            val savedBuiltin = if (builtinKey.isNotEmpty()) prefs.getString(builtinKey, "") ?: "" else ""
            if (savedBuiltin == BUILTIN_WIDGET_TRIP || savedBuiltin == BUILTIN_WIDGET_COMPASS) {
                mountBuiltinWidgetForSlot(slotKey, savedBuiltin)
                continue
            }
            val savedId = prefs.getInt(prefKeyForWidgetSlot(slotKey), -1)
            if (savedId != -1 && appWidgetManager.getAppWidgetInfo(savedId) != null) {
                mountWidgetForSlot(slotKey, savedId)
            } else {
                updatePage2WidgetSlotUi(slotKey, hasWidget = false)
            }
        }

        // Long-press the middle BT / Widget card to bind, replace, or remove a widget
        findViewById<View>(R.id.middleStatusCard).setOnLongClickListener {
            showManageWidgetDialog(SLOT_MIDDLE, "Middle Card Widget")
            true
        }
        findViewById<View>(R.id.middleStatusCard).setOnClickListener {
            openPhoneOverlay()
        }

        // Page 2 Top & Bottom widget slots (Built-In GPS Trip Computer, Compass, or Android App Widgets)
        widgetP2TopEmpty.setOnClickListener { showManageWidgetDialog(SLOT_P2_TOP, "Top Widget Slot") }
        widgetP2TopCard.setOnLongClickListener {
            showManageWidgetDialog(SLOT_P2_TOP, "Top Widget Slot")
            true
        }
        btnWidgetP2TopManage.setOnClickListener {
            showManageWidgetDialog(SLOT_P2_TOP, "Top Widget Slot")
        }

        widgetP2BottomEmpty.setOnClickListener { showManageWidgetDialog(SLOT_P2_BOTTOM, "Bottom Widget Slot") }
        widgetP2BottomCard.setOnLongClickListener {
            showManageWidgetDialog(SLOT_P2_BOTTOM, "Bottom Widget Slot")
            true
        }
        btnWidgetP2BottomManage.setOnClickListener {
            showManageWidgetDialog(SLOT_P2_BOTTOM, "Bottom Widget Slot")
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

    private fun mountWidgetForSlot(slotKey: String, appWidgetId: Int) {
        val info = appWidgetManager.getAppWidgetInfo(appWidgetId) ?: return
        val prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val prefKey = prefKeyForWidgetSlot(slotKey)
        val prevId = prefs.getInt(prefKey, -1)
        if (prevId != -1 && prevId != appWidgetId) {
            try { appWidgetHost.deleteAppWidgetId(prevId) } catch (_: Throwable) {}
        }
        tripWidgetBindings.remove(slotKey)
        compassWidgetBindings.remove(slotKey)

        val hostView = appWidgetHost.createView(applicationContext, appWidgetId, info)
        hostView.setAppWidget(appWidgetId, info)
        val targetContainer = containerForWidgetSlot(slotKey)
        targetContainer.removeAllViews()
        targetContainer.addView(
            hostView,
            FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            )
        )
        targetContainer.post {
            try {
                val density = resources.displayMetrics.density
                val wDp = (targetContainer.width / density).toInt().coerceAtLeast(120)
                val hDp = (targetContainer.height / density).toInt().coerceAtLeast(80)
                @Suppress("DEPRECATION")
                hostView.updateAppWidgetSize(null, wDp, hDp, wDp, hDp)
            } catch (_: Throwable) {
            }
        }
        updatePage2WidgetSlotUi(slotKey, hasWidget = true)
        val builtinKey = builtinPrefKeyForWidgetSlot(slotKey)
        val editor = prefs.edit().putInt(prefKey, appWidgetId)
        if (builtinKey.isNotEmpty()) {
            editor.remove(builtinKey)
        }
        editor.apply()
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
                    @Suppress("DEPRECATION")
                    startActivityForResult(intent, REQ_CREATE_APPWIDGET)
                } else {
                    mountWidgetForSlot(pendingWidgetSlotKey, widgetId)
                }
            } else if (requestCode == REQ_CREATE_APPWIDGET) {
                mountWidgetForSlot(pendingWidgetSlotKey, widgetId)
            }
        } else if (widgetId != -1) {
            appWidgetHost.deleteAppWidgetId(widgetId)
        }
    }

    private fun updateMediaSourceButtons(isRadio: Boolean) {
        val activeText = Color.parseColor("#1E1B4B")
        val inactiveText = Color.parseColor("#CCFFFFFF")

        if (isRadio) {
            btnMediaSrcBt.setBackgroundResource(R.drawable.bg_pill_inactive)
            txtMediaSrcBt.setTextColor(inactiveText)
            imgMediaSrcBt.imageTintList = ColorStateList.valueOf(inactiveText)

            btnMediaSrcRadio.setBackgroundResource(R.drawable.bg_pill_active)
            txtMediaSrcRadio.setTextColor(activeText)
            imgMediaSrcRadio.imageTintList = ColorStateList.valueOf(activeText)
        } else {
            btnMediaSrcBt.setBackgroundResource(R.drawable.bg_pill_active)
            txtMediaSrcBt.setTextColor(activeText)
            imgMediaSrcBt.imageTintList = ColorStateList.valueOf(activeText)

            btnMediaSrcRadio.setBackgroundResource(R.drawable.bg_pill_inactive)
            txtMediaSrcRadio.setTextColor(inactiveText)
            imgMediaSrcRadio.imageTintList = ColorStateList.valueOf(inactiveText)
        }
    }

    private fun updateRadioLogoUi(isRadio: Boolean, logo: Bitmap?) {
        if (!::radioLogoFrame.isInitialized) return
        if (isRadio && logo != null) {
            imgRadioStationLogo.setImageBitmap(logo)
            radioLogoFrame.visibility = View.VISIBLE
            txtTrackTitle.textSize = 28f
            txtTrackTitle.maxLines = 2
            txtTrackArtist.textSize = 20f
        } else {
            imgRadioStationLogo.setImageDrawable(null)
            radioLogoFrame.visibility = View.GONE
            txtTrackTitle.textSize = 32f
            txtTrackTitle.maxLines = 2
            txtTrackArtist.textSize = 22f
        }
    }

    private fun renderHomeMediaCard(state: LiveMediaState) {
        showingRadioSource = state.isRadio
        updateMediaSourceButtons(state.isRadio)
        updateRadioLogoUi(state.isRadio, state.embeddedArtwork)
        txtTrackTitle.text = state.title
        txtTrackArtist.text = state.artist
        btnMediaPlayPause.setImageResource(
            if (state.isPlaying) R.drawable.ic_media_pause else R.drawable.ic_media_play
        )
        mediaVisualizer.setPlaying(state.isPlaying)
    }

    private fun switchMediaSource(toRadio: Boolean) {
        if (toRadio) {
            cancelPendingReturnHome(clearWindow = true)
            MediaMonitorService.clearBluetoothPreference()
            showingRadioSource = true
            updateMediaSourceButtons(true)
            mediaVisualizer.setPlaying(true)
            if (MediaMonitorService.switchSourceInBackground(this, true)) {
                return
            }
            launchPackage("${cfg.radioPackage}", keepInBackground = true)
        } else {
            val wasRadioActive = showingRadioSource || MediaMonitorService.currentState.isRadio
            MediaMonitorService.selectBluetoothSource(this)
            renderHomeMediaCard(MediaMonitorService.currentBtState)
            handoffToBluetoothAudio(wasRadioActive = wasRadioActive, allowMcuWake = true)
        }
    }

    private fun setupMediaControls() {
        findViewById<ImageButton>(R.id.btnMediaPrev).setOnClickListener {
            if (!showingRadioSource) {
                if (!MediaMonitorService.sendBtMediaAction(this, KeyEvent.KEYCODE_MEDIA_PREVIOUS)) {
                    handoffToBluetoothAudio(wasRadioActive = false, allowMcuWake = true)
                }
            } else {
                MediaMonitorService.sendMediaAction(this, KeyEvent.KEYCODE_MEDIA_PREVIOUS)
            }
        }
        btnMediaPlayPause.setOnClickListener {
            if (!showingRadioSource) {
                if (!MediaMonitorService.sendBtMediaAction(this, KeyEvent.KEYCODE_MEDIA_PLAY_PAUSE)) {
                    handoffToBluetoothAudio(wasRadioActive = false, allowMcuWake = true)
                }
            } else {
                MediaMonitorService.sendMediaAction(this, KeyEvent.KEYCODE_MEDIA_PLAY_PAUSE)
            }
        }
        findViewById<ImageButton>(R.id.btnMediaNext).setOnClickListener {
            if (!showingRadioSource) {
                if (!MediaMonitorService.sendBtMediaAction(this, KeyEvent.KEYCODE_MEDIA_NEXT)) {
                    handoffToBluetoothAudio(wasRadioActive = false, allowMcuWake = true)
                }
            } else {
                MediaMonitorService.sendMediaAction(this, KeyEvent.KEYCODE_MEDIA_NEXT)
            }
        }

        // Top 2 source buttons: Left = BT Music, Right = Radio
        updateMediaSourceButtons(showingRadioSource)
        btnMediaSrcBt.setOnClickListener {
            switchMediaSource(false)
        }
        btnMediaSrcRadio.setOnClickListener {
            switchMediaSource(true)
        }

        // Tap the shared Media Card to open the built-in Bluetooth Music Player (or Radio if active)
        rightMusicCard.setOnClickListener {
            if (showingRadioSource) {
                launchPackage("${cfg.radioPackage}")
            } else {
                openBtMusicOverlay()
            }
        }

        // Long-press the shared Media Card to grant Notification Listener permission for BT & NavRadio+
        rightMusicCard.setOnLongClickListener {
            startActivity(Intent(Settings.ACTION_NOTIFICATION_LISTENER_SETTINGS))
            true
        }

        MediaMonitorService.setStateListener { state ->
            runOnUiThread {
                renderHomeMediaCard(state)
                renderBtMusicOverlayState(MediaMonitorService.currentBtState)
                refreshBluetoothStatus()
            }
        }
    }

    private fun setupBtMusicOverlay() {
        findViewById<View>(R.id.btnBtMusicClose).setOnClickListener {
            closeBtMusicOverlay()
        }
        findViewById<ImageButton>(R.id.btnBtMusicPrev).setOnClickListener {
            if (!MediaMonitorService.sendBtMediaAction(this, KeyEvent.KEYCODE_MEDIA_PREVIOUS)) {
                handoffToBluetoothAudio(wasRadioActive = false, allowMcuWake = true)
            }
        }
        btnBtMusicPlayPause.setOnClickListener {
            if (!MediaMonitorService.sendBtMediaAction(this, KeyEvent.KEYCODE_MEDIA_PLAY_PAUSE)) {
                handoffToBluetoothAudio(wasRadioActive = false, allowMcuWake = true)
            }
        }
        findViewById<ImageButton>(R.id.btnBtMusicNext).setOnClickListener {
            if (!MediaMonitorService.sendBtMediaAction(this, KeyEvent.KEYCODE_MEDIA_NEXT)) {
                handoffToBluetoothAudio(wasRadioActive = false, allowMcuWake = true)
            }
        }
        seekBtMusicProgress.setOnSeekBarChangeListener(object : SeekBar.OnSeekBarChangeListener {
            override fun onProgressChanged(seekBar: SeekBar?, progress: Int, fromUser: Boolean) {
                if (fromUser) {
                    val dur = MediaMonitorService.currentBtState.durationMs
                    if (dur > 0L) {
                        val posMs = (dur * progress.toLong()) / 1000L
                        txtBtMusicElapsed.text = formatTrackClock(posMs)
                    }
                }
            }

            override fun onStartTrackingTouch(seekBar: SeekBar?) {
                btMusicUserSeeking = true
            }

            override fun onStopTrackingTouch(seekBar: SeekBar?) {
                btMusicUserSeeking = false
                val dur = MediaMonitorService.currentBtState.durationMs
                val prog = seekBar?.progress ?: 0
                if (dur > 0L) {
                    val posMs = (dur * prog.toLong()) / 1000L
                    MediaMonitorService.seekBtTo(posMs)
                }
            }
        })
        renderBtMusicOverlayState(MediaMonitorService.currentBtState)
    }

    private fun handoffToBluetoothAudio(wasRadioActive: Boolean, allowMcuWake: Boolean) {
        pendingBtWakeRunnable?.let { bgSwitchHandler.removeCallbacks(it) }
        pendingBtWakeRunnable = null

        // 1. Stop NavRadio+ via its MediaSession so it releases the hardware FM tuner
        MediaMonitorService.selectBluetoothSource(this)

        // 2. Briefly claim and abandon STREAM_MUSIC audio focus (and unmute STREAM_MUSIC silently)
        //    so NavRadio+ drops FM focus BEFORE Bluetooth claims the HCN MCU audio channel
        if (wasRadioActive) {
            try {
                val am = getSystemService(Context.AUDIO_SERVICE) as AudioManager
                try {
                    am.adjustStreamVolume(AudioManager.STREAM_MUSIC, AudioManager.ADJUST_UNMUTE, 0)
                } catch (_: Throwable) {
                }
                val dummyListener = AudioManager.OnAudioFocusChangeListener { }
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                    val req = AudioFocusRequest.Builder(AudioManager.AUDIOFOCUS_GAIN)
                        .setAudioAttributes(
                            AudioAttributes.Builder()
                                .setUsage(AudioAttributes.USAGE_MEDIA)
                                .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC)
                                .build()
                        )
                        .setOnAudioFocusChangeListener(dummyListener)
                        .build()
                    am.requestAudioFocus(req)
                    bgSwitchHandler.postDelayed({
                        try {
                            am.abandonAudioFocusRequest(req)
                        } catch (_: Throwable) {
                        }
                    }, 180L)
                } else {
                    @Suppress("DEPRECATION")
                    am.requestAudioFocus(
                        dummyListener,
                        AudioManager.STREAM_MUSIC,
                        AudioManager.AUDIOFOCUS_GAIN
                    )
                    bgSwitchHandler.postDelayed({
                        try {
                            @Suppress("DEPRECATION")
                            am.abandonAudioFocus(dummyListener)
                        } catch (_: Throwable) {
                        }
                    }, 180L)
                }
            } catch (_: Throwable) {
            }
        }

        // 3. After NavRadio+ releases FM focus, switch HCN MCU to Bluetooth A2DP:
        //    - Coming from Radio on HCN/UIS8581A: briefly wake stock BT Music with 1350ms settle time
        //      so the hardware MCU audio multiplexer flips from FM -> BT A2DP and unmutes speakers,
        //      then return cleanly to our launcher (keeping btMusicOverlay open if it was opened).
        //    - Already on Bluetooth: resume active MediaSession silently with zero screen flash.
        val delayMs = if (wasRadioActive) 240L else 0L
        val wakeTask = Runnable {
            pendingBtWakeRunnable = null
            if (wasRadioActive && allowMcuWake) {
                launchBtMusicPlayer(keepInBackground = true)
            } else if (!MediaMonitorService.switchSourceInBackground(this, toRadio = false) && allowMcuWake) {
                launchBtMusicPlayer(keepInBackground = true)
            }
            renderBtMusicOverlayState(MediaMonitorService.currentBtState)
        }
        pendingBtWakeRunnable = wakeTask
        if (delayMs > 0L) {
            bgSwitchHandler.postDelayed(wakeTask, delayMs)
        } else {
            wakeTask.run()
        }
    }

    private fun openBtMusicOverlay() {
        MediaMonitorService.ensureConnectedAndSynced(this)
        val wasRadioActive = showingRadioSource || MediaMonitorService.currentState.isRadio
        val hasBtSession = MediaMonitorService.hasActiveBtSession()
        cancelPendingReturnHome(clearWindow = true)
        appDrawerOverlay.visibility = View.GONE
        launcherSettingsOverlay.visibility = View.GONE
        materialIconPickerOverlay.visibility = View.GONE
        phoneOverlay.visibility = View.GONE
        btMusicOverlay.visibility = View.VISIBLE
        mediaVisualizer.onHostPause()
        btMusicVisualizer.onHostResume()

        // Immediately switch the Now Playing card to Bluetooth Music in the background
        MediaMonitorService.selectBluetoothSource(this)
        renderHomeMediaCard(MediaMonitorService.currentBtState)
        renderBtMusicOverlayState(MediaMonitorService.currentBtState)
        refreshBluetoothStatus(forceProxyRefresh = true)
        bgSwitchHandler.removeCallbacks(btMusicProgressRunnable)
        bgSwitchHandler.post(btMusicProgressRunnable)

        // Wake the stock HCN BT Music player in the background whenever switching from Radio
        // OR when no live Bluetooth MediaSession exists yet (e.g. cold boot with card already on BT)
        if (wasRadioActive || !hasBtSession) {
            handoffToBluetoothAudio(wasRadioActive = wasRadioActive, allowMcuWake = true)
        }
    }

    private fun closeBtMusicOverlay() {
        btMusicOverlay.visibility = View.GONE
        bgSwitchHandler.removeCallbacks(btMusicProgressRunnable)
        btMusicVisualizer.onHostPause()
        mediaVisualizer.onHostResume()
    }

    private fun formatTrackClock(ms: Long): String {
        if (ms <= 0L) return "00:00"
        val totalSec = (ms / 1000L).coerceAtLeast(0L)
        val mins = totalSec / 60L
        val secs = totalSec % 60L
        return String.format(Locale.US, "%02d:%02d", mins, secs)
    }

    private fun updateBtMusicProgressBar(state: LiveMediaState) {
        if (btMusicUserSeeking) return
        val dur = state.durationMs
        if (dur <= 0L) {
            seekBtMusicProgress.progress = 0
            txtBtMusicElapsed.text = if (state.positionMs > 0L) formatTrackClock(state.positionMs) else "--:--"
            txtBtMusicDuration.text = "--:--"
            return
        }
        val livePos = if (state.isPlaying && state.positionUpdatedAtElapsedMs > 0L) {
            val delta = ((SystemClock.elapsedRealtime() - state.positionUpdatedAtElapsedMs) *
                state.playbackSpeed.coerceAtLeast(0f)).toLong()
            (state.positionMs + delta).coerceIn(0L, dur)
        } else {
            state.positionMs.coerceIn(0L, dur)
        }
        val permille = ((livePos * 1000L) / dur).toInt().coerceIn(0, 1000)
        seekBtMusicProgress.progress = permille
        txtBtMusicElapsed.text = formatTrackClock(livePos)
        txtBtMusicDuration.text = formatTrackClock(dur)
    }

    private fun renderBtMusicOverlayState(rawState: LiveMediaState) {
        if (!::btMusicOverlay.isInitialized) return
        // Never allow Radio metadata to appear inside the Bluetooth Music Player
        val state = if (rawState.isRadio) {
            LiveMediaState(
                title = "Not Playing",
                album = "",
                artist = "Bluetooth Audio Ready",
                sourcePackage = "",
                isRadio = false,
                isPlaying = false
            )
        } else {
            rawState
        }
        txtBtMusicConnected.text = lastConnectedPhoneName ?: "Not Connected"
        txtBtMusicTitle.text = state.title.ifBlank { "Not Playing" }
        if (state.album.isNotBlank()) {
            txtBtMusicAlbum.text = state.album
            txtBtMusicAlbum.visibility = View.VISIBLE
        } else {
            txtBtMusicAlbum.visibility = View.GONE
        }
        txtBtMusicArtist.text = state.artist.ifBlank { "Bluetooth Audio Ready" }
        btnBtMusicPlayPause.setImageResource(
            if (state.isPlaying) R.drawable.ic_media_pause else R.drawable.ic_media_play
        )
        btMusicVisualizer.setPlaying(state.isPlaying)
        updateBtMusicProgressBar(state)
    }

    private fun resolveTargetDisplayLabel(target: String): String {
        if (target == DRAWER_SENTINEL) return "All Apps Drawer"
        if (target == LAUNCHER_SETTINGS_SENTINEL) return "Launcher Options"
        if (target == PHONE_DIALER_SENTINEL) return "Phone Dialer & Book"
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

    private fun queryLaunchableApps(): List<ResolveInfo> {
        val seen = LinkedHashSet<String>()
        val combined = mutableListOf<ResolveInfo>()

        val launcherIntent = Intent(Intent.ACTION_MAIN, null).addCategory(Intent.CATEGORY_LAUNCHER)
        val flags = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) PackageManager.MATCH_ALL else 0
        val launcherResults = try {
            packageManager.queryIntentActivities(launcherIntent, flags)
        } catch (_: Exception) {
            packageManager.queryIntentActivities(launcherIntent, 0)
        }
        for (ri in launcherResults) {
            val key = "\${ri.activityInfo.packageName}/\${ri.activityInfo.name}"
            if (seen.add(key)) {
                combined.add(ri)
            }
        }

        val leanbackIntent = Intent(Intent.ACTION_MAIN, null).addCategory(Intent.CATEGORY_LEANBACK_LAUNCHER)
        val leanbackResults = try {
            packageManager.queryIntentActivities(leanbackIntent, flags)
        } catch (_: Exception) {
            emptyList()
        }
        for (ri in leanbackResults) {
            val key = "\${ri.activityInfo.packageName}/\${ri.activityInfo.name}"
            if (seen.add(key)) {
                combined.add(ri)
            }
        }

        combined.sortBy { it.loadLabel(packageManager).toString().lowercase() }
        return combined
    }

    @SuppressLint("NotifyDataSetChanged")
    private fun refreshAppDrawerApps() {
        val fresh = queryLaunchableApps()
        drawerApps.clear()
        drawerApps.addAll(fresh)
        appDrawerRecycler.adapter?.notifyDataSetChanged()
    }

    private fun setupAppDrawer() {
        findViewById<Button>(R.id.btnCloseDrawer).setOnClickListener {
            appDrawerOverlay.visibility = View.GONE
        }
        appDrawerRecycler.layoutManager = GridLayoutManager(this, 6)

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

            // Position 0 is Launcher Options; Position 1 is Phone; Position 2 is BT Music; positions 3..N are installed apps
            override fun getItemCount() = drawerApps.size + 3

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
                if (position == 1) {
                    icon.setImageResource(R.drawable.ic_dock_phone)
                    label.text = "Phone"
                    holder.itemView.setOnClickListener {
                        appDrawerOverlay.visibility = View.GONE
                        openPhoneOverlay()
                    }
                    holder.itemView.setOnLongClickListener {
                        showPinToDockDialog(PHONE_DIALER_SENTINEL, "Phone Dialer & Book")
                        true
                    }
                    return
                }
                if (position == 2) {
                    icon.setImageResource(R.drawable.ic_dock_music)
                    label.text = "BT Music"
                    holder.itemView.setOnClickListener {
                        appDrawerOverlay.visibility = View.GONE
                        openBtMusicOverlay()
                    }
                    holder.itemView.setOnLongClickListener {
                        showPinToDockDialog(BT_MUSIC_SENTINEL, "BT Music")
                        true
                    }
                    return
                }
                val info = drawerApps[position - 3]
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
        refreshAppDrawerApps()
    }

    private fun openPhoneOverlay(initialTab: String = phoneActiveTab) {
        appDrawerOverlay.visibility = View.GONE
        launcherSettingsOverlay.visibility = View.GONE
        materialIconPickerOverlay.visibility = View.GONE
        txtPhoneConnectedSub.text = if (lastConnectedPhoneName != null) {
            "·  \$lastConnectedPhoneName"
        } else {
            "·  Not Connected"
        }
        phoneOverlay.visibility = View.VISIBLE
        selectPhoneTab(initialTab)
        refreshBluetoothStatus(forceProxyRefresh = true)
        requestPhoneReadPermissionsIfFirstOpen()
        reloadPhoneData()
    }

    private fun requestPhoneReadPermissionsIfFirstOpen() {
        val prefs = getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        if (prefs.getBoolean(KEY_PHONE_PERMS_ASKED, false)) return
        val needed = mutableListOf<String>()
        if (!PhoneBookManager.hasContactsPermission(this)) {
            needed.add(Manifest.permission.READ_CONTACTS)
        }
        if (!PhoneBookManager.hasCallLogPermission(this)) {
            needed.add(Manifest.permission.READ_CALL_LOG)
        }
        if (!PhoneBookManager.hasCallPhonePermission(this)) {
            needed.add(Manifest.permission.CALL_PHONE)
        }
        prefs.edit().putBoolean(KEY_PHONE_PERMS_ASKED, true).apply()
        if (needed.isNotEmpty()) {
            ActivityCompat.requestPermissions(this, needed.toTypedArray(), REQ_PHONE_PERMS)
        }
    }

    private fun playDialTone(digit: String) {
        try {
            if (dtmfTone == null) {
                dtmfTone = ToneGenerator(AudioManager.STREAM_DTMF, 65)
            }
            val tone = when (digit) {
                "0" -> ToneGenerator.TONE_DTMF_0
                "1" -> ToneGenerator.TONE_DTMF_1
                "2" -> ToneGenerator.TONE_DTMF_2
                "3" -> ToneGenerator.TONE_DTMF_3
                "4" -> ToneGenerator.TONE_DTMF_4
                "5" -> ToneGenerator.TONE_DTMF_5
                "6" -> ToneGenerator.TONE_DTMF_6
                "7" -> ToneGenerator.TONE_DTMF_7
                "8" -> ToneGenerator.TONE_DTMF_8
                "9" -> ToneGenerator.TONE_DTMF_9
                "*" -> ToneGenerator.TONE_DTMF_S
                "#" -> ToneGenerator.TONE_DTMF_P
                else -> ToneGenerator.TONE_DTMF_0
            }
            dtmfTone?.startTone(tone, 90)
        } catch (_: Throwable) {
        }
    }

    private fun updateDialerDisplay() {
        if (dialedNumber.isEmpty()) {
            txtDialedNumber.text = ""
            txtDialerMatch.text = "Tap digits to dial via Bluetooth"
            return
        }
        txtDialedNumber.text = PhoneBookManager.formatPhoneNumber(dialedNumber)
        val match = PhoneBookManager.findContactByNumber(allPhoneContacts, dialedNumber)
        txtDialerMatch.text = if (match != null) {
            match.name
        } else {
            "Ready to call via Bluetooth"
        }
    }

    private fun triggerPhoneCall(rawNumber: String, displayName: String? = null) {
        val clean = PhoneBookManager.sanitizeDialable(rawNumber)
        if (clean.isEmpty()) {
            Toast.makeText(this, "Enter a phone number first", Toast.LENGTH_SHORT).show()
            return
        }
        val matchedName = displayName?.takeIf { it.isNotBlank() }
            ?: PhoneBookManager.findContactByNumber(allPhoneContacts, clean)?.name
        if (!PhoneBookManager.hasCallPhonePermission(this)) {
            pendingCallNumber = clean
            pendingCallName = matchedName
            ActivityCompat.requestPermissions(
                this,
                arrayOf(Manifest.permission.CALL_PHONE),
                REQ_CALL_PERM
            )
            return
        }
        val label = matchedName ?: PhoneBookManager.formatPhoneNumber(clean)
        Toast.makeText(this, "Calling \$label via Bluetooth...", Toast.LENGTH_SHORT).show()
        PhoneBookManager.placeCall(this, clean, matchedName) {
            launchBluetoothConnectionApp()
        }
        reloadPhoneData()
    }

    private fun showAddFavoriteDialog(prefillNumber: String = "", prefillName: String = "") {
        val density = resources.displayMetrics.density
        val pad = (18f * density).toInt()
        val box = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(pad, (12f * density).toInt(), pad, 0)
        }
        val inputName = EditText(this).apply {
            hint = "Contact Name (e.g. Home, Work)"
            setText(prefillName)
            textSize = 18f
            setSingleLine(true)
        }
        val inputNum = EditText(this).apply {
            hint = "Phone Number"
            setText(prefillNumber)
            textSize = 18f
            inputType = android.text.InputType.TYPE_CLASS_PHONE
            setSingleLine(true)
        }
        box.addView(inputName)
        box.addView(inputNum)
        AlertDialog.Builder(this)
            .setTitle("Save Favorite Contact")
            .setView(box)
            .setPositiveButton("Save") { _, _ ->
                val num = inputNum.text?.toString()?.trim().orEmpty()
                val name = inputName.text?.toString()?.trim().orEmpty()
                if (PhoneBookManager.sanitizeDialable(num).isEmpty()) {
                    Toast.makeText(this, "Please enter a valid number", Toast.LENGTH_SHORT).show()
                    return@setPositiveButton
                }
                PhoneBookManager.addOrUpdateFavorite(this, name, num)
                reloadPhoneData()
                Toast.makeText(this, "Saved to Favorites", Toast.LENGTH_SHORT).show()
            }
            .setNegativeButton("Cancel", null)
            .show()
    }

    private fun selectPhoneTab(tab: String) {
        phoneActiveTab = tab
        val activeColor = Color.parseColor("#1E1B4B")
        val inactiveColor = Color.parseColor("#E6FFFFFF")
        val tabs = listOf(
            "dialer" to tabPhoneDialer,
            "favorites" to tabPhoneFavorites,
            "contacts" to tabPhoneContacts,
            "recents" to tabPhoneRecents
        )
        for ((key, view) in tabs) {
            val selected = key == tab
            view.setBackgroundResource(if (selected) R.drawable.bg_pill_active else R.drawable.bg_pill_inactive)
            view.setTextColor(if (selected) activeColor else inactiveColor)
        }
        panelPhoneDialer.visibility = if (tab == "dialer") View.VISIBLE else View.GONE
        panelPhoneFavorites.visibility = if (tab == "favorites") View.VISIBLE else View.GONE
        panelPhoneContacts.visibility = if (tab == "contacts") View.VISIBLE else View.GONE
        panelPhoneRecents.visibility = if (tab == "recents") View.VISIBLE else View.GONE
    }

    @SuppressLint("NotifyDataSetChanged")
    private fun filterPhoneContacts(query: String) {
        val q = query.trim().lowercase()
        val qDigits = PhoneBookManager.digitsOnly(q)
        filteredPhoneContacts.clear()
        if (q.isEmpty()) {
            filteredPhoneContacts.addAll(allPhoneContacts)
        } else {
            for (c in allPhoneContacts) {
                val matchesName = c.name.lowercase().contains(q)
                val matchesNum = qDigits.isNotEmpty() && c.normalized.contains(qDigits)
                if (matchesName || matchesNum) {
                    filteredPhoneContacts.add(c)
                }
            }
        }
        recyclerPhoneContacts.adapter?.notifyDataSetChanged()
        txtContactsEmpty.visibility = if (filteredPhoneContacts.isEmpty()) View.VISIBLE else View.GONE
        txtContactsEmpty.text = when {
            q.isNotEmpty() -> "No contacts match '\$query'"
            !PhoneBookManager.hasContactsPermission(this) ->
                "Grant Contacts access above to load synced contacts, or tap + Add Contact"
            else -> "No contacts found yet · Tap + Add Contact to add speed-dial numbers"
        }
    }

    @SuppressLint("NotifyDataSetChanged")
    private fun reloadPhoneData() {
        val contacts = PhoneBookManager.loadContacts(this)
        allPhoneContacts.clear()
        allPhoneContacts.addAll(contacts)

        val favs = PhoneBookManager.getFavorites(this)
        favoriteContacts.clear()
        favoriteContacts.addAll(favs)
        recyclerPhoneFavorites.adapter?.notifyDataSetChanged()
        txtFavoritesEmpty.visibility = if (favoriteContacts.isEmpty()) View.VISIBLE else View.GONE

        btnContactsGrantPerm.visibility =
            if (PhoneBookManager.hasContactsPermission(this)) View.GONE else View.VISIBLE
        filterPhoneContacts(editContactSearch.text?.toString().orEmpty())

        btnRecentsGrantPerm.visibility =
            if (PhoneBookManager.hasCallLogPermission(this)) View.GONE else View.VISIBLE
        val recents = PhoneBookManager.loadRecentCalls(this, contacts)
        recentCallEntries.clear()
        recentCallEntries.addAll(recents)
        recyclerPhoneRecents.adapter?.notifyDataSetChanged()
        txtRecentsEmpty.visibility = if (recentCallEntries.isEmpty()) View.VISIBLE else View.GONE

        updateDialerDisplay()
    }

    private fun setupPhoneOverlay() {
        val density = resources.displayMetrics.density

        findViewById<View>(R.id.btnClosePhone).setOnClickListener {
            phoneOverlay.visibility = View.GONE
        }
        findViewById<View>(R.id.btnPhoneBtSettings).setOnClickListener {
            phoneOverlay.visibility = View.GONE
            launchBluetoothConnectionApp()
        }
        txtPhoneConnectedSub.setOnClickListener {
            if (lastConnectedPhoneName != null) {
                showRenameConnectedPhoneDialog()
            }
        }

        tabPhoneDialer.setOnClickListener { selectPhoneTab("dialer") }
        tabPhoneFavorites.setOnClickListener {
            selectPhoneTab("favorites")
            reloadPhoneData()
        }
        tabPhoneContacts.setOnClickListener {
            selectPhoneTab("contacts")
            reloadPhoneData()
        }
        tabPhoneRecents.setOnClickListener {
            selectPhoneTab("recents")
            reloadPhoneData()
        }

        // Dialer Keypad bindings
        val keypadPairs = listOf(
            R.id.btnKey1 to "1",
            R.id.btnKey2 to "2",
            R.id.btnKey3 to "3",
            R.id.btnKey4 to "4",
            R.id.btnKey5 to "5",
            R.id.btnKey6 to "6",
            R.id.btnKey7 to "7",
            R.id.btnKey8 to "8",
            R.id.btnKey9 to "9",
            R.id.btnKeyStar to "*",
            R.id.btnKey0 to "0",
            R.id.btnKeyHash to "#"
        )
        for ((resId, digit) in keypadPairs) {
            val keyView = findViewById<View>(resId)
            keyView.setOnClickListener {
                if (dialedNumber.length < 24) {
                    dialedNumber += digit
                    playDialTone(digit)
                    updateDialerDisplay()
                }
            }
            if (digit == "0") {
                keyView.setOnLongClickListener {
                    if (dialedNumber.length < 24) {
                        dialedNumber += "+"
                        playDialTone("0")
                        updateDialerDisplay()
                    }
                    true
                }
            }
        }

        val btnBack = findViewById<View>(R.id.btnDialBackspace)
        btnBack.setOnClickListener {
            if (dialedNumber.isNotEmpty()) {
                dialedNumber = dialedNumber.dropLast(1)
                updateDialerDisplay()
            }
        }
        btnBack.setOnLongClickListener {
            dialedNumber = ""
            updateDialerDisplay()
            true
        }

        findViewById<View>(R.id.btnDialSaveFav).setOnClickListener {
            val match = PhoneBookManager.findContactByNumber(allPhoneContacts, dialedNumber)
            showAddFavoriteDialog(dialedNumber, match?.name.orEmpty())
        }

        findViewById<View>(R.id.btnDialCall).setOnClickListener {
            triggerPhoneCall(dialedNumber)
        }

        findViewById<View>(R.id.btnAddFavorite).setOnClickListener {
            showAddFavoriteDialog()
        }
        findViewById<View>(R.id.btnContactsAddCustom).setOnClickListener {
            showAddFavoriteDialog()
        }
        btnContactsGrantPerm.setOnClickListener {
            ActivityCompat.requestPermissions(
                this,
                arrayOf(Manifest.permission.READ_CONTACTS),
                REQ_PHONE_PERMS
            )
        }
        btnRecentsGrantPerm.setOnClickListener {
            ActivityCompat.requestPermissions(
                this,
                arrayOf(Manifest.permission.READ_CALL_LOG),
                REQ_PHONE_PERMS
            )
        }

        editContactSearch.addTextChangedListener(object : TextWatcher {
            override fun beforeTextChanged(s: CharSequence?, start: Int, count: Int, after: Int) {}
            override fun onTextChanged(s: CharSequence?, start: Int, before: Int, count: Int) {
                filterPhoneContacts(s?.toString().orEmpty())
            }
            override fun afterTextChanged(s: Editable?) {}
        })

        // Favorites 3-column Speed-Dial Grid
        recyclerPhoneFavorites.layoutManager = GridLayoutManager(this, 3)
        recyclerPhoneFavorites.adapter = object : RecyclerView.Adapter<RecyclerView.ViewHolder>() {
            override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): RecyclerView.ViewHolder {
                val card = LinearLayout(parent.context).apply {
                    orientation = LinearLayout.HORIZONTAL
                    gravity = android.view.Gravity.CENTER_VERTICAL
                    setBackgroundResource(R.drawable.bg_pill_inactive)
                    val p = (16f * density).toInt()
                    setPadding(p, (14f * density).toInt(), p, (14f * density).toInt())
                    layoutParams = ViewGroup.MarginLayoutParams(
                        ViewGroup.LayoutParams.MATCH_PARENT,
                        (104f * density).toInt()
                    ).apply {
                        val m = (6f * density).toInt()
                        setMargins(m, m, m, m)
                    }
                }
                val avatar = TextView(parent.context).apply {
                    id = android.R.id.icon
                    gravity = android.view.Gravity.CENTER
                    textSize = 20f
                    setTypeface(null, android.graphics.Typeface.BOLD)
                    setTextColor(Color.WHITE)
                    background = GradientDrawable().apply {
                        shape = GradientDrawable.OVAL
                        setColor(Color.parseColor("#38FFFFFF"))
                    }
                    val sz = (52f * density).toInt()
                    layoutParams = LinearLayout.LayoutParams(sz, sz).apply {
                        marginEnd = (14f * density).toInt()
                    }
                }
                val col = LinearLayout(parent.context).apply {
                    orientation = LinearLayout.VERTICAL
                    layoutParams = LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f)
                }
                val nameTv = TextView(parent.context).apply {
                    id = android.R.id.text1
                    textSize = 20f
                    setTypeface(null, android.graphics.Typeface.BOLD)
                    setTextColor(Color.WHITE)
                    maxLines = 1
                    ellipsize = android.text.TextUtils.TruncateAt.END
                }
                val numTv = TextView(parent.context).apply {
                    id = android.R.id.text2
                    textSize = 15f
                    setTextColor(Color.parseColor("#CCFFFFFF"))
                    maxLines = 1
                    ellipsize = android.text.TextUtils.TruncateAt.END
                }
                col.addView(nameTv)
                col.addView(numTv)
                card.addView(avatar)
                card.addView(col)
                return object : RecyclerView.ViewHolder(card) {}
            }

            override fun getItemCount() = favoriteContacts.size

            override fun onBindViewHolder(holder: RecyclerView.ViewHolder, position: Int) {
                val c = favoriteContacts[position]
                holder.itemView.findViewById<TextView>(android.R.id.icon).text =
                    PhoneBookManager.initials(c.name)
                holder.itemView.findViewById<TextView>(android.R.id.text1).text = c.name
                holder.itemView.findViewById<TextView>(android.R.id.text2).text =
                    PhoneBookManager.formatPhoneNumber(c.number)
                holder.itemView.setOnClickListener {
                    triggerPhoneCall(c.number, c.name)
                }
                holder.itemView.setOnLongClickListener {
                    AlertDialog.Builder(this@MainActivity)
                        .setTitle("Remove Favorite")
                        .setMessage("Remove \${c.name} from Favorites?")
                        .setPositiveButton("Remove") { _, _ ->
                            PhoneBookManager.removeFavorite(this@MainActivity, c.number)
                            reloadPhoneData()
                        }
                        .setNegativeButton("Cancel", null)
                        .show()
                    true
                }
            }
        }

        // Phonebook Contacts List
        recyclerPhoneContacts.layoutManager = androidx.recyclerview.widget.LinearLayoutManager(this)
        recyclerPhoneContacts.adapter = object : RecyclerView.Adapter<RecyclerView.ViewHolder>() {
            override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): RecyclerView.ViewHolder {
                val row = LinearLayout(parent.context).apply {
                    orientation = LinearLayout.HORIZONTAL
                    gravity = android.view.Gravity.CENTER_VERTICAL
                    setBackgroundResource(R.drawable.bg_pill_inactive)
                    val ph = (16f * density).toInt()
                    val pv = (10f * density).toInt()
                    setPadding(ph, pv, ph, pv)
                    layoutParams = ViewGroup.MarginLayoutParams(
                        ViewGroup.LayoutParams.MATCH_PARENT,
                        (72f * density).toInt()
                    ).apply {
                        bottomMargin = (8f * density).toInt()
                    }
                }
                val avatar = TextView(parent.context).apply {
                    id = android.R.id.icon
                    gravity = android.view.Gravity.CENTER
                    textSize = 18f
                    setTypeface(null, android.graphics.Typeface.BOLD)
                    setTextColor(Color.WHITE)
                    background = GradientDrawable().apply {
                        shape = GradientDrawable.OVAL
                        setColor(Color.parseColor("#33FFFFFF"))
                    }
                    val sz = (46f * density).toInt()
                    layoutParams = LinearLayout.LayoutParams(sz, sz).apply {
                        marginEnd = (14f * density).toInt()
                    }
                }
                val col = LinearLayout(parent.context).apply {
                    orientation = LinearLayout.VERTICAL
                    layoutParams = LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f)
                }
                val nameTv = TextView(parent.context).apply {
                    id = android.R.id.text1
                    textSize = 20f
                    setTypeface(null, android.graphics.Typeface.BOLD)
                    setTextColor(Color.WHITE)
                    maxLines = 1
                    ellipsize = android.text.TextUtils.TruncateAt.END
                }
                val numTv = TextView(parent.context).apply {
                    id = android.R.id.text2
                    textSize = 15f
                    setTextColor(Color.parseColor("#CCFFFFFF"))
                    maxLines = 1
                }
                col.addView(nameTv)
                col.addView(numTv)

                val starBtn = TextView(parent.context).apply {
                    id = android.R.id.button1
                    gravity = android.view.Gravity.CENTER
                    textSize = 24f
                    val sz = (52f * density).toInt()
                    layoutParams = LinearLayout.LayoutParams(sz, sz).apply {
                        marginEnd = (8f * density).toInt()
                    }
                }
                val callTag = TextView(parent.context).apply {
                    id = android.R.id.button2
                    text = "Call"
                    textSize = 16f
                    setTypeface(null, android.graphics.Typeface.BOLD)
                    setTextColor(Color.WHITE)
                    gravity = android.view.Gravity.CENTER
                    setBackgroundResource(R.drawable.bg_call_button)
                    layoutParams = LinearLayout.LayoutParams(
                        (88f * density).toInt(),
                        (44f * density).toInt()
                    )
                }
                row.addView(avatar)
                row.addView(col)
                row.addView(starBtn)
                row.addView(callTag)
                return object : RecyclerView.ViewHolder(row) {}
            }

            override fun getItemCount() = filteredPhoneContacts.size

            override fun onBindViewHolder(holder: RecyclerView.ViewHolder, position: Int) {
                val c = filteredPhoneContacts[position]
                val isFav = PhoneBookManager.isFavorite(this@MainActivity, c.number)
                holder.itemView.findViewById<TextView>(android.R.id.icon).text =
                    PhoneBookManager.initials(c.name)
                holder.itemView.findViewById<TextView>(android.R.id.text1).text = c.name
                holder.itemView.findViewById<TextView>(android.R.id.text2).text =
                    PhoneBookManager.formatPhoneNumber(c.number)
                val starBtn = holder.itemView.findViewById<TextView>(android.R.id.button1)
                starBtn.text = if (isFav) "★" else "☆"
                starBtn.setTextColor(if (isFav) Color.parseColor("#FACC15") else Color.parseColor("#99FFFFFF"))
                starBtn.setOnClickListener {
                    val nowFav = PhoneBookManager.toggleFavorite(this@MainActivity, c.name, c.number)
                    Toast.makeText(
                        this@MainActivity,
                        if (nowFav) "Added \${c.name} to Favorites" else "Removed from Favorites",
                        Toast.LENGTH_SHORT
                    ).show()
                    reloadPhoneData()
                }
                val dialAction = View.OnClickListener { triggerPhoneCall(c.number, c.name) }
                holder.itemView.setOnClickListener(dialAction)
                holder.itemView.findViewById<View>(android.R.id.button2).setOnClickListener(dialAction)
            }
        }

        // Recent Calls List
        recyclerPhoneRecents.layoutManager = androidx.recyclerview.widget.LinearLayoutManager(this)
        recyclerPhoneRecents.adapter = object : RecyclerView.Adapter<RecyclerView.ViewHolder>() {
            override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): RecyclerView.ViewHolder {
                val row = LinearLayout(parent.context).apply {
                    orientation = LinearLayout.HORIZONTAL
                    gravity = android.view.Gravity.CENTER_VERTICAL
                    setBackgroundResource(R.drawable.bg_pill_inactive)
                    val ph = (16f * density).toInt()
                    val pv = (10f * density).toInt()
                    setPadding(ph, pv, ph, pv)
                    layoutParams = ViewGroup.MarginLayoutParams(
                        ViewGroup.LayoutParams.MATCH_PARENT,
                        (72f * density).toInt()
                    ).apply {
                        bottomMargin = (8f * density).toInt()
                    }
                }
                val dirBadge = TextView(parent.context).apply {
                    id = android.R.id.icon
                    gravity = android.view.Gravity.CENTER
                    textSize = 20f
                    setTypeface(null, android.graphics.Typeface.BOLD)
                    background = GradientDrawable().apply {
                        shape = GradientDrawable.OVAL
                        setColor(Color.parseColor("#2AFFFFFF"))
                    }
                    val sz = (46f * density).toInt()
                    layoutParams = LinearLayout.LayoutParams(sz, sz).apply {
                        marginEnd = (14f * density).toInt()
                    }
                }
                val col = LinearLayout(parent.context).apply {
                    orientation = LinearLayout.VERTICAL
                    layoutParams = LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f)
                }
                val titleTv = TextView(parent.context).apply {
                    id = android.R.id.text1
                    textSize = 20f
                    setTypeface(null, android.graphics.Typeface.BOLD)
                    setTextColor(Color.WHITE)
                    maxLines = 1
                    ellipsize = android.text.TextUtils.TruncateAt.END
                }
                val metaTv = TextView(parent.context).apply {
                    id = android.R.id.text2
                    textSize = 15f
                    setTextColor(Color.parseColor("#CCFFFFFF"))
                    maxLines = 1
                    ellipsize = android.text.TextUtils.TruncateAt.END
                }
                col.addView(titleTv)
                col.addView(metaTv)

                val starBtn = TextView(parent.context).apply {
                    id = android.R.id.button1
                    gravity = android.view.Gravity.CENTER
                    textSize = 24f
                    val sz = (52f * density).toInt()
                    layoutParams = LinearLayout.LayoutParams(sz, sz).apply {
                        marginEnd = (8f * density).toInt()
                    }
                }
                val callTag = TextView(parent.context).apply {
                    id = android.R.id.button2
                    text = "Call"
                    textSize = 16f
                    setTypeface(null, android.graphics.Typeface.BOLD)
                    setTextColor(Color.WHITE)
                    gravity = android.view.Gravity.CENTER
                    setBackgroundResource(R.drawable.bg_call_button)
                    layoutParams = LinearLayout.LayoutParams(
                        (88f * density).toInt(),
                        (44f * density).toInt()
                    )
                }
                row.addView(dirBadge)
                row.addView(col)
                row.addView(starBtn)
                row.addView(callTag)
                return object : RecyclerView.ViewHolder(row) {}
            }

            override fun getItemCount() = recentCallEntries.size

            override fun onBindViewHolder(holder: RecyclerView.ViewHolder, position: Int) {
                val r = recentCallEntries[position]
                val dirTv = holder.itemView.findViewById<TextView>(android.R.id.icon)
                val (arrow, typeLabel, arrowColor) = when (r.type) {
                    PhoneBookManager.TYPE_INCOMING -> Triple("↙", "Incoming", Color.parseColor("#38BDF8"))
                    PhoneBookManager.TYPE_MISSED -> Triple("✕", "Missed", Color.parseColor("#F87171"))
                    else -> Triple("↗", "Outgoing", Color.parseColor("#34D399"))
                }
                dirTv.text = arrow
                dirTv.setTextColor(arrowColor)

                val formattedNum = PhoneBookManager.formatPhoneNumber(r.number)
                val displayName = r.name.ifEmpty { formattedNum }
                holder.itemView.findViewById<TextView>(android.R.id.text1).text = displayName
                val timeText = PhoneBookManager.formatRelativeTime(r.timestamp)
                val metaParts = listOfNotNull(
                    typeLabel,
                    if (r.name.isNotEmpty()) formattedNum else null,
                    timeText.takeIf { it.isNotEmpty() }
                )
                holder.itemView.findViewById<TextView>(android.R.id.text2).text = metaParts.joinToString(" · ")

                val isFav = PhoneBookManager.isFavorite(this@MainActivity, r.number)
                val starBtn = holder.itemView.findViewById<TextView>(android.R.id.button1)
                starBtn.text = if (isFav) "★" else "☆"
                starBtn.setTextColor(if (isFav) Color.parseColor("#FACC15") else Color.parseColor("#99FFFFFF"))
                starBtn.setOnClickListener {
                    val nowFav = PhoneBookManager.toggleFavorite(this@MainActivity, displayName, r.number)
                    Toast.makeText(
                        this@MainActivity,
                        if (nowFav) "Saved to Favorites" else "Removed from Favorites",
                        Toast.LENGTH_SHORT
                    ).show()
                    reloadPhoneData()
                }
                val dialAction = View.OnClickListener { triggerPhoneCall(r.number, r.name.ifEmpty { null }) }
                holder.itemView.setOnClickListener(dialAction)
                holder.itemView.findViewById<View>(android.R.id.button2).setOnClickListener(dialAction)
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
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            val hasBtConnect = ContextCompat.checkSelfPermission(this, Manifest.permission.BLUETOOTH_CONNECT) ==
                PackageManager.PERMISSION_GRANTED
            if (!hasBtConnect && !prefs.getBoolean(KEY_BT_PERM_ASKED, false)) {
                prefs.edit().putBoolean(KEY_BT_PERM_ASKED, true).apply()
                toRequest.add(Manifest.permission.BLUETOOTH_CONNECT)
            }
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
            val bestLast = listOf(
                LocationManager.GPS_PROVIDER,
                LocationManager.NETWORK_PROVIDER,
                LocationManager.PASSIVE_PROVIDER
            ).mapNotNull { provider ->
                try {
                    locationManager?.getLastKnownLocation(provider)
                } catch (_: Throwable) {
                    null
                }
            }.maxByOrNull { it.time }
            if (bestLast != null) {
                lastLocation = bestLast
                val pt = GeoPoint(bestLast.latitude, bestLast.longitude)
                mapView.controller.setCenter(pt)
                updateMapVehicleMarker(pt)
                mapView.invalidate()
                refreshWeatherIfNeeded(force = false)
            }
            locationManager?.requestLocationUpdates(LocationManager.GPS_PROVIDER, 1000L, 2f, this)
        } catch (_: Throwable) {
        }
    }

    private fun updateMapVehicleMarker(pt: GeoPoint) {
        if (carMarker == null) {
            carMarker = Marker(mapView).apply {
                setAnchor(Marker.ANCHOR_CENTER, Marker.ANCHOR_CENTER)
                title = "Vehicle"
            }
            mapView.overlays.add(carMarker)
        }
        carMarker?.position = pt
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
                        if (btMusicOverlay.visibility == View.VISIBLE) {
                            btMusicVisualizer.onPermissionGranted()
                        } else {
                            mediaVisualizer.onPermissionGranted()
                        }
                    } else if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S &&
                        perm == Manifest.permission.BLUETOOTH_CONNECT
                    ) {
                        refreshBluetoothStatus()
                    }
                }
            }
        } else if (requestCode == REQ_PHONE_PERMS) {
            reloadPhoneData()
        } else if (requestCode == REQ_CALL_PERM) {
            val num = pendingCallNumber
            val name = pendingCallName
            pendingCallNumber = null
            pendingCallName = null
            if (!num.isNullOrEmpty()) {
                val label = name ?: PhoneBookManager.formatPhoneNumber(num)
                Toast.makeText(this, "Calling \$label via Bluetooth...", Toast.LENGTH_SHORT).show()
                PhoneBookManager.placeCall(this, num, name) {
                    launchBluetoothConnectionApp()
                }
                reloadPhoneData()
            }
        }
    }

    override fun onLocationChanged(location: Location) {
        val prevTripLoc = lastTripLocation
        lastLocation = location
        val rawSpeed = if (useMph) location.speed * 2.23694f else location.speed * 3.6f
        val spdInt = rawSpeed.toInt()
        txtSpeed.text = spdInt.toString()
        val nowMs = System.currentTimeMillis()

        // Update GPS Trip Computer & Compass telemetry
        val goodAccuracy = !location.hasAccuracy() || location.accuracy <= 60f
        var movedMeters = 0f
        if (goodAccuracy && prevTripLoc != null) {
            val deltaM = prevTripLoc.distanceTo(location)
            if (deltaM in 3f..500f && (location.speed >= 0.6f || deltaM >= 10f)) {
                tripDistanceMeters += deltaM.toDouble()
                movedMeters = deltaM
                lastTripLocation = location
            } else if (deltaM > 500f) {
                lastTripLocation = location
            }
        } else if (goodAccuracy && prevTripLoc == null) {
            lastTripLocation = location
        }
        if (location.hasSpeed() && location.speed >= 0.6f || movedMeters >= 8f) {
            lastTripMovingAtMs = nowMs
        }
        if (location.hasSpeed() && location.speed in 0.5f..95f && location.speed > tripMaxSpeedMps) {
            tripMaxSpeedMps = location.speed
        }
        if (location.hasBearing() && (location.speed >= 0.8f || !hasCompassBearing)) {
            lastCompassBearing = ((location.bearing % 360f) + 360f) % 360f
            hasCompassBearing = true
        } else if (prevTripLoc != null && movedMeters >= 5f) {
            lastCompassBearing = ((prevTripLoc.bearingTo(location) % 360f) + 360f) % 360f
            hasCompassBearing = true
        }
        if (location.hasAltitude()) {
            lastAltitudeMeters = location.altitude
        }
        if (location.hasAccuracy()) {
            lastGpsAccuracyM = location.accuracy
        }
        refreshDrivingWidgetsUi()

        if (nowMs - lastSavedCoordsMs > 30_000L) {
            lastSavedCoordsMs = nowMs
            getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
                .edit()
                .putString(KEY_LAST_LAT, location.latitude.toString())
                .putString(KEY_LAST_LON, location.longitude.toString())
                .apply()
        }
        refreshWeatherIfNeeded(force = false)
        val pt = GeoPoint(location.latitude, location.longitude)
        if (mapView.visibility == View.VISIBLE) {
            mapView.controller.animateTo(pt)
        } else {
            mapView.controller.setCenter(pt)
        }
        updateMapVehicleMarker(pt)
        if (mapView.visibility == View.VISIBLE) {
            mapView.invalidate()
        }
    }

    @Deprecated("Deprecated in Java")
    override fun onBackPressed() {
        when {
            btMusicOverlay.visibility == View.VISIBLE -> {
                closeBtMusicOverlay()
            }
            phoneOverlay.visibility == View.VISIBLE -> {
                phoneOverlay.visibility = View.GONE
            }
            materialIconPickerOverlay.visibility == View.VISIBLE -> {
                materialIconPickerOverlay.visibility = View.GONE
            }
            launcherSettingsOverlay.visibility == View.VISIBLE -> {
                launcherSettingsOverlay.visibility = View.GONE
            }
            appDrawerOverlay.visibility == View.VISIBLE -> {
                appDrawerOverlay.visibility = View.GONE
            }
            currentHomePage != 0 -> {
                setHomePage(0, animate = true)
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

  const overlayBgHex = `#FF${palette.background.replace('#', '')}`;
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

        <!-- TWO-PAGE SWIPEABLE HOME WORKSPACE (Page 1: Dashboard · Page 2: Live Weather & Android Widgets) -->
        <FrameLayout
            android:id="@+id/homePagerContainer"
            android:layout_width="match_parent"
            android:layout_height="0dp"
            android:layout_weight="1">

        <!-- PAGE 1: Primary 3-Column Frosted Glass Dashboard -->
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
                    android:src="@drawable/${
                        cfg.carGraphic === 'fusion'
                          ? 'bg_car_fusion_road'
                          : cfg.carGraphic === 'truck'
                          ? 'bg_car_truck_road'
                          : cfg.carGraphic === 'suv'
                          ? 'bg_car_suv_road'
                          : 'bg_car_generic_road'
                      }" />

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
                                        android:layout_width="match_parent"
                                        android:layout_height="wrap_content"
                                        android:ellipsize="end"
                                        android:gravity="center"
                                        android:includeFontPadding="false"
                                        android:maxLines="2"
                                        android:text="BT Disconnected"
                                        android:textColor="@color/launcher_text_primary"
                                        android:textSize="26sp"
                                        android:textStyle="bold" />

                                    <TextView
                                        android:id="@+id/txtBtStatusSubtitle"
                                        android:layout_width="match_parent"
                                        android:layout_height="wrap_content"
                                        android:layout_marginTop="4dp"
                                        android:ellipsize="end"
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

                    <!-- RIGHT HERO CARD: Full-Height Dynamic Bluetooth Music & NavRadio+ Card -->
                    <LinearLayout
                        android:id="@+id/rightMusicCard"
                        android:layout_width="match_parent"
                        android:layout_height="match_parent"
                        android:background="@drawable/bg_music_card"
                        android:gravity="center_horizontal"
                        android:orientation="vertical"
                        android:padding="16dp">

                        <!-- Top 2 Source Buttons: Left = BT Music, Right = Radio -->
                        <LinearLayout
                            android:layout_width="match_parent"
                            android:layout_height="46dp"
                            android:gravity="center_vertical"
                            android:orientation="horizontal">

                            <LinearLayout
                                android:id="@+id/btnMediaSrcBt"
                                android:layout_width="0dp"
                                android:layout_height="match_parent"
                                android:layout_marginEnd="8dp"
                                android:layout_weight="1"
                                android:background="@drawable/bg_pill_active"
                                android:clickable="true"
                                android:focusable="true"
                                android:gravity="center"
                                android:orientation="horizontal"
                                android:paddingHorizontal="10dp">

                                <ImageView
                                    android:id="@+id/imgMediaSrcBt"
                                    android:layout_width="20dp"
                                    android:layout_height="20dp"
                                    android:contentDescription="Bluetooth Music"
                                    android:src="@drawable/ic_dock_bluetooth" />

                                <TextView
                                    android:id="@+id/txtMediaSrcBt"
                                    android:layout_width="wrap_content"
                                    android:layout_height="wrap_content"
                                    android:layout_marginStart="6dp"
                                    android:maxLines="1"
                                    android:text="BT Music"
                                    android:textColor="#1E1B4B"
                                    android:textSize="16sp"
                                    android:textStyle="bold" />
                            </LinearLayout>

                            <LinearLayout
                                android:id="@+id/btnMediaSrcRadio"
                                android:layout_width="0dp"
                                android:layout_height="match_parent"
                                android:layout_weight="1"
                                android:background="@drawable/bg_pill_inactive"
                                android:clickable="true"
                                android:focusable="true"
                                android:gravity="center"
                                android:orientation="horizontal"
                                android:paddingHorizontal="10dp">

                                <ImageView
                                    android:id="@+id/imgMediaSrcRadio"
                                    android:layout_width="20dp"
                                    android:layout_height="20dp"
                                    android:contentDescription="Radio"
                                    android:src="@drawable/ic_dock_radio" />

                                <TextView
                                    android:id="@+id/txtMediaSrcRadio"
                                    android:layout_width="wrap_content"
                                    android:layout_height="wrap_content"
                                    android:layout_marginStart="6dp"
                                    android:maxLines="1"
                                    android:text="Radio"
                                    android:textColor="#CCFFFFFF"
                                    android:textSize="16sp"
                                    android:textStyle="bold" />
                            </LinearLayout>
                        </LinearLayout>

                        <View
                            android:layout_width="match_parent"
                            android:layout_height="0dp"
                            android:layout_weight="1" />

                        <FrameLayout
                            android:id="@+id/radioLogoFrame"
                            android:layout_width="wrap_content"
                            android:layout_height="156dp"
                            android:layout_gravity="center_horizontal"
                            android:layout_marginBottom="14dp"
                            android:background="@drawable/bg_radio_logo_badge"
                            android:clipToOutline="true"
                            android:padding="10dp"
                            android:visibility="gone">

                            <ImageView
                                android:id="@+id/imgRadioStationLogo"
                                android:layout_width="wrap_content"
                                android:layout_height="match_parent"
                                android:adjustViewBounds="true"
                                android:contentDescription="Radio Station Logo"
                                android:maxWidth="310dp"
                                android:minWidth="120dp"
                                android:scaleType="fitCenter" />
                        </FrameLayout>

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
                            android:layout_height="46dp"
                            android:layout_marginHorizontal="10dp"
                            android:layout_marginBottom="12dp" />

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
            </LinearLayout>
                </LinearLayout>
        </FrameLayout>

        <!-- PAGE 2: Live GPS Weather Hero (38%) + Two Wide Android App Widget Slots (62%) -->
        <LinearLayout
            android:id="@+id/pageWidgets"
            android:layout_width="match_parent"
            android:layout_height="match_parent"
            android:orientation="horizontal"
            android:paddingHorizontal="18dp"
            android:paddingBottom="6dp"
            android:translationX="1280dp">

            <!-- LEFT 38%: Live GPS Weather Card -->
            <LinearLayout
                android:id="@+id/weatherCard"
                android:layout_width="0dp"
                android:layout_height="match_parent"
                android:layout_marginEnd="14dp"
                android:layout_weight="38"
                android:background="@drawable/bg_glass_card"
                android:orientation="vertical"
                android:padding="20dp">

                <!-- Header: Location + °F/°C Toggle + Refresh -->
                <LinearLayout
                    android:layout_width="match_parent"
                    android:layout_height="wrap_content"
                    android:gravity="center_vertical"
                    android:orientation="horizontal">

                    <TextView
                        android:id="@+id/txtWeatherLocation"
                        android:layout_width="0dp"
                        android:layout_height="wrap_content"
                        android:layout_weight="1"
                        android:ellipsize="end"
                        android:maxLines="1"
                        android:text="Local Weather"
                        android:textColor="@color/launcher_text_primary"
                        android:textSize="22sp"
                        android:textStyle="bold" />

                    <TextView
                        android:id="@+id/btnWeatherUnitToggle"
                        android:layout_width="48dp"
                        android:layout_height="44dp"
                        android:layout_marginEnd="8dp"
                        android:background="@drawable/bg_pill_inactive"
                        android:gravity="center"
                        android:text="°F"
                        android:textColor="@color/launcher_text_primary"
                        android:textSize="16sp"
                        android:textStyle="bold" />

                    <ImageButton
                        android:id="@+id/btnWeatherRefresh"
                        android:layout_width="44dp"
                        android:layout_height="44dp"
                        android:background="@drawable/bg_pill_inactive"
                        android:contentDescription="Refresh Weather"
                        android:padding="10dp"
                        android:scaleType="fitCenter"
                        android:src="@drawable/ic_refresh" />
                </LinearLayout>

                <!-- Hero Temperature & Condition Icon -->
                <LinearLayout
                    android:layout_width="match_parent"
                    android:layout_height="wrap_content"
                    android:layout_marginTop="16dp"
                    android:gravity="center_vertical"
                    android:orientation="horizontal">

                    <ImageView
                        android:id="@+id/imgWeatherIcon"
                        android:layout_width="76dp"
                        android:layout_height="76dp"
                        android:layout_marginEnd="16dp"
                        android:contentDescription="Weather Condition"
                        android:src="@drawable/ic_weather_partly_cloudy" />

                    <LinearLayout
                        android:layout_width="0dp"
                        android:layout_height="wrap_content"
                        android:layout_weight="1"
                        android:orientation="vertical">

                        <TextView
                            android:id="@+id/txtWeatherTemp"
                            android:layout_width="wrap_content"
                            android:layout_height="wrap_content"
                            android:includeFontPadding="false"
                            android:text="--°"
                            android:textColor="@color/launcher_text_primary"
                            android:textSize="66sp"
                            android:textStyle="bold" />

                        <TextView
                            android:id="@+id/txtWeatherCondition"
                            android:layout_width="wrap_content"
                            android:layout_height="wrap_content"
                            android:layout_marginTop="2dp"
                            android:ellipsize="end"
                            android:maxLines="1"
                            android:text="Waiting for GPS"
                            android:textColor="@color/launcher_text_primary"
                            android:textSize="20sp"
                            android:textStyle="bold" />
                    </LinearLayout>
                </LinearLayout>

                <!-- High/Low & Secondary Weather Details -->
                <TextView
                    android:id="@+id/txtWeatherHighLow"
                    android:layout_width="match_parent"
                    android:layout_height="wrap_content"
                    android:layout_marginTop="14dp"
                    android:text="H --  ·  L --"
                    android:textColor="#E6FFFFFF"
                    android:textSize="17sp"
                    android:textStyle="bold" />

                <TextView
                    android:id="@+id/txtWeatherMetrics"
                    android:layout_width="match_parent"
                    android:layout_height="wrap_content"
                    android:layout_marginTop="6dp"
                    android:ellipsize="end"
                    android:maxLines="1"
                    android:text="Feels --  ·  Humidity --%  ·  Wind --"
                    android:textColor="#BFFFFFFF"
                    android:textSize="14sp" />

                <!-- Hairline Divider -->
                <View
                    android:layout_width="match_parent"
                    android:layout_height="1dp"
                    android:layout_marginVertical="16dp"
                    android:background="#28FFFFFF" />

                <!-- 4-Step Upcoming Hourly Forecast Strip -->
                <LinearLayout
                    android:layout_width="match_parent"
                    android:layout_height="0dp"
                    android:layout_weight="1"
                    android:gravity="center_vertical"
                    android:orientation="horizontal">

                    <LinearLayout
                        android:layout_width="0dp"
                        android:layout_height="wrap_content"
                        android:layout_weight="1"
                        android:gravity="center"
                        android:orientation="vertical">
                        <TextView
                            android:id="@+id/txtHourTime0"
                            android:layout_width="wrap_content"
                            android:layout_height="wrap_content"
                            android:text="--"
                            android:textColor="#BFFFFFFF"
                            android:textSize="13sp" />
                        <ImageView
                            android:id="@+id/imgHourIcon0"
                            android:layout_width="32dp"
                            android:layout_height="32dp"
                            android:layout_marginVertical="6dp"
                            android:src="@drawable/ic_weather_partly_cloudy" />
                        <TextView
                            android:id="@+id/txtHourTemp0"
                            android:layout_width="wrap_content"
                            android:layout_height="wrap_content"
                            android:text="--°"
                            android:textColor="@color/launcher_text_primary"
                            android:textSize="17sp"
                            android:textStyle="bold" />
                        <TextView
                            android:id="@+id/txtHourPop0"
                            android:layout_width="wrap_content"
                            android:layout_height="wrap_content"
                            android:text=""
                            android:textColor="#7DD3FC"
                            android:textSize="12sp" />
                    </LinearLayout>

                    <LinearLayout
                        android:layout_width="0dp"
                        android:layout_height="wrap_content"
                        android:layout_weight="1"
                        android:gravity="center"
                        android:orientation="vertical">
                        <TextView
                            android:id="@+id/txtHourTime1"
                            android:layout_width="wrap_content"
                            android:layout_height="wrap_content"
                            android:text="--"
                            android:textColor="#BFFFFFFF"
                            android:textSize="13sp" />
                        <ImageView
                            android:id="@+id/imgHourIcon1"
                            android:layout_width="32dp"
                            android:layout_height="32dp"
                            android:layout_marginVertical="6dp"
                            android:src="@drawable/ic_weather_partly_cloudy" />
                        <TextView
                            android:id="@+id/txtHourTemp1"
                            android:layout_width="wrap_content"
                            android:layout_height="wrap_content"
                            android:text="--°"
                            android:textColor="@color/launcher_text_primary"
                            android:textSize="17sp"
                            android:textStyle="bold" />
                        <TextView
                            android:id="@+id/txtHourPop1"
                            android:layout_width="wrap_content"
                            android:layout_height="wrap_content"
                            android:text=""
                            android:textColor="#7DD3FC"
                            android:textSize="12sp" />
                    </LinearLayout>

                    <LinearLayout
                        android:layout_width="0dp"
                        android:layout_height="wrap_content"
                        android:layout_weight="1"
                        android:gravity="center"
                        android:orientation="vertical">
                        <TextView
                            android:id="@+id/txtHourTime2"
                            android:layout_width="wrap_content"
                            android:layout_height="wrap_content"
                            android:text="--"
                            android:textColor="#BFFFFFFF"
                            android:textSize="13sp" />
                        <ImageView
                            android:id="@+id/imgHourIcon2"
                            android:layout_width="32dp"
                            android:layout_height="32dp"
                            android:layout_marginVertical="6dp"
                            android:src="@drawable/ic_weather_partly_cloudy" />
                        <TextView
                            android:id="@+id/txtHourTemp2"
                            android:layout_width="wrap_content"
                            android:layout_height="wrap_content"
                            android:text="--°"
                            android:textColor="@color/launcher_text_primary"
                            android:textSize="17sp"
                            android:textStyle="bold" />
                        <TextView
                            android:id="@+id/txtHourPop2"
                            android:layout_width="wrap_content"
                            android:layout_height="wrap_content"
                            android:text=""
                            android:textColor="#7DD3FC"
                            android:textSize="12sp" />
                    </LinearLayout>

                    <LinearLayout
                        android:layout_width="0dp"
                        android:layout_height="wrap_content"
                        android:layout_weight="1"
                        android:gravity="center"
                        android:orientation="vertical">
                        <TextView
                            android:id="@+id/txtHourTime3"
                            android:layout_width="wrap_content"
                            android:layout_height="wrap_content"
                            android:text="--"
                            android:textColor="#BFFFFFFF"
                            android:textSize="13sp" />
                        <ImageView
                            android:id="@+id/imgHourIcon3"
                            android:layout_width="32dp"
                            android:layout_height="32dp"
                            android:layout_marginVertical="6dp"
                            android:src="@drawable/ic_weather_partly_cloudy" />
                        <TextView
                            android:id="@+id/txtHourTemp3"
                            android:layout_width="wrap_content"
                            android:layout_height="wrap_content"
                            android:text="--°"
                            android:textColor="@color/launcher_text_primary"
                            android:textSize="17sp"
                            android:textStyle="bold" />
                        <TextView
                            android:id="@+id/txtHourPop3"
                            android:layout_width="wrap_content"
                            android:layout_height="wrap_content"
                            android:text=""
                            android:textColor="#7DD3FC"
                            android:textSize="12sp" />
                    </LinearLayout>
                </LinearLayout>

                <TextView
                    android:id="@+id/txtWeatherUpdated"
                    android:layout_width="match_parent"
                    android:layout_height="wrap_content"
                    android:layout_marginTop="8dp"
                    android:ellipsize="end"
                    android:maxLines="1"
                    android:text="Auto-updates once GPS &amp; internet connect"
                    android:textColor="#99FFFFFF"
                    android:textSize="12sp" />
            </LinearLayout>

            <!-- RIGHT 62%: Two Wide Landscape Android App Widget Slots -->
            <LinearLayout
                android:layout_width="0dp"
                android:layout_height="match_parent"
                android:layout_weight="62"
                android:orientation="vertical">

                <!-- Top Wide Android Widget Slot -->
                <FrameLayout
                    android:id="@+id/widgetP2TopCard"
                    android:layout_width="match_parent"
                    android:layout_height="0dp"
                    android:layout_marginBottom="14dp"
                    android:layout_weight="1"
                    android:background="@drawable/bg_glass_card"
                    android:clipToOutline="true">

                    <FrameLayout
                        android:id="@+id/widgetP2TopContainer"
                        android:layout_width="match_parent"
                        android:layout_height="match_parent"
                        android:padding="10dp" />

                    <LinearLayout
                        android:id="@+id/widgetP2TopEmpty"
                        android:layout_width="match_parent"
                        android:layout_height="match_parent"
                        android:gravity="center"
                        android:orientation="vertical"
                        android:padding="20dp">

                        <ImageView
                            android:layout_width="40dp"
                            android:layout_height="40dp"
                            android:alpha="0.85"
                            android:contentDescription="Add Widget"
                            android:src="@drawable/ic_widget_add" />

                        <TextView
                            android:layout_width="wrap_content"
                            android:layout_height="wrap_content"
                            android:layout_marginTop="8dp"
                            android:text="Add Widget"
                            android:textColor="@color/launcher_text_primary"
                            android:textSize="20sp"
                            android:textStyle="bold" />

                        <TextView
                            android:layout_width="wrap_content"
                            android:layout_height="wrap_content"
                            android:layout_marginTop="4dp"
                            android:text="Tap to add GPS Trip Computer, Compass, or any Android app widget"
                            android:textColor="#B3FFFFFF"
                            android:textSize="14sp" />
                    </LinearLayout>

                    <TextView
                        android:id="@+id/btnWidgetP2TopManage"
                        android:layout_width="44dp"
                        android:layout_height="44dp"
                        android:layout_gravity="top|end"
                        android:alpha="0.65"
                        android:gravity="center"
                        android:text="⋮"
                        android:textColor="@color/launcher_text_primary"
                        android:textSize="22sp"
                        android:textStyle="bold"
                        android:visibility="gone" />
                </FrameLayout>

                <!-- Bottom Wide Android Widget Slot -->
                <FrameLayout
                    android:id="@+id/widgetP2BottomCard"
                    android:layout_width="match_parent"
                    android:layout_height="0dp"
                    android:layout_weight="1"
                    android:background="@drawable/bg_glass_card"
                    android:clipToOutline="true">

                    <FrameLayout
                        android:id="@+id/widgetP2BottomContainer"
                        android:layout_width="match_parent"
                        android:layout_height="match_parent"
                        android:padding="10dp" />

                    <LinearLayout
                        android:id="@+id/widgetP2BottomEmpty"
                        android:layout_width="match_parent"
                        android:layout_height="match_parent"
                        android:gravity="center"
                        android:orientation="vertical"
                        android:padding="20dp">

                        <ImageView
                            android:layout_width="40dp"
                            android:layout_height="40dp"
                            android:alpha="0.85"
                            android:contentDescription="Add Widget"
                            android:src="@drawable/ic_widget_add" />

                        <TextView
                            android:layout_width="wrap_content"
                            android:layout_height="wrap_content"
                            android:layout_marginTop="8dp"
                            android:text="Add Second Widget"
                            android:textColor="@color/launcher_text_primary"
                            android:textSize="20sp"
                            android:textStyle="bold" />

                        <TextView
                            android:layout_width="wrap_content"
                            android:layout_height="wrap_content"
                            android:layout_marginTop="4dp"
                            android:text="Tap to add GPS Trip Computer, Compass, or any Android app widget"
                            android:textColor="#B3FFFFFF"
                            android:textSize="14sp" />
                    </LinearLayout>

                    <TextView
                        android:id="@+id/btnWidgetP2BottomManage"
                        android:layout_width="44dp"
                        android:layout_height="44dp"
                        android:layout_gravity="top|end"
                        android:alpha="0.65"
                        android:gravity="center"
                        android:text="⋮"
                        android:textColor="@color/launcher_text_primary"
                        android:textSize="22sp"
                        android:textStyle="bold"
                        android:visibility="gone" />
                </FrameLayout>
            </LinearLayout>
        </LinearLayout>
        </FrameLayout>

        <!-- PAGE INDICATOR DOTS (Swipe or Tap to Switch Dashboard / Widgets Page) -->
        <LinearLayout
            android:id="@+id/pageDotsBar"
            android:layout_width="match_parent"
            android:layout_height="22dp"
            android:gravity="center"
            android:orientation="horizontal">

            <LinearLayout
                android:id="@+id/pageDot0Btn"
                android:layout_width="48dp"
                android:layout_height="match_parent"
                android:gravity="center">
                <View
                    android:id="@+id/pageDot0"
                    android:layout_width="22dp"
                    android:layout_height="7dp"
                    android:background="@drawable/bg_page_dot_active" />
            </LinearLayout>

            <LinearLayout
                android:id="@+id/pageDot1Btn"
                android:layout_width="48dp"
                android:layout_height="match_parent"
                android:gravity="center">
                <View
                    android:id="@+id/pageDot1"
                    android:layout_width="7dp"
                    android:layout_height="7dp"
                    android:background="@drawable/bg_page_dot_inactive" />
            </LinearLayout>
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

    <!-- Full-Screen Solid App Drawer Overlay -->
    <LinearLayout
        android:id="@+id/appDrawerOverlay"
        android:layout_width="match_parent"
        android:layout_height="match_parent"
        android:background="${overlayBgHex}"
        android:clickable="true"
        android:elevation="16dp"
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
        android:padding="20dp"
        android:visibility="gone">

        <!-- Header -->
        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:gravity="center_vertical"
            android:orientation="horizontal">

            <ImageView
                android:layout_width="32dp"
                android:layout_height="32dp"
                android:contentDescription="Settings"
                android:src="@drawable/ic_dock_settings"
                android:tint="#7DD3FC" />

            <TextView
                android:layout_width="0dp"
                android:layout_height="wrap_content"
                android:layout_marginStart="12dp"
                android:layout_weight="1"
                android:text="Launcher Settings"
                android:textColor="#FFFFFF"
                android:textSize="28sp"
                android:textStyle="bold" />

            <TextView
                android:id="@+id/btnCloseSettings"
                android:layout_width="wrap_content"
                android:layout_height="48dp"
                android:background="@drawable/bg_pill_active"
                android:clickable="true"
                android:focusable="true"
                android:gravity="center"
                android:paddingHorizontal="24dp"
                android:text="✕  Close"
                android:textColor="#1E1B4B"
                android:textSize="20sp"
                android:textStyle="bold" />
        </LinearLayout>

        <!-- 2-Column Frosted Glass Cards -->
        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="0dp"
            android:layout_marginTop="14dp"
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
                android:padding="14dp">

                <!-- Speedometer Units -->
                <TextView
                    android:layout_width="wrap_content"
                    android:layout_height="wrap_content"
                    android:fontFamily="monospace"
                    android:text="SPEEDOMETER UNITS"
                    android:textColor="#D9FFFFFF"
                    android:textSize="15sp"
                    android:textStyle="bold" />

                <LinearLayout
                    android:layout_width="match_parent"
                    android:layout_height="44dp"
                    android:layout_marginTop="4dp"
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
                        android:textSize="18sp"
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
                        android:textSize="18sp"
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
                    android:textColor="#D9FFFFFF"
                    android:textSize="15sp"
                    android:textStyle="bold" />

                <LinearLayout
                    android:layout_width="match_parent"
                    android:layout_height="44dp"
                    android:layout_marginTop="4dp"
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
                        android:textSize="18sp"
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
                        android:textSize="18sp"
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
                    android:textColor="#D9FFFFFF"
                    android:textSize="15sp"
                    android:textStyle="bold" />

                <LinearLayout
                    android:layout_width="match_parent"
                    android:layout_height="44dp"
                    android:layout_marginTop="4dp"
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
                        android:textSize="18sp"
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
                        android:textSize="18sp"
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
                    android:textColor="#D9FFFFFF"
                    android:textSize="15sp"
                    android:textStyle="bold" />

                <LinearLayout
                    android:layout_width="match_parent"
                    android:layout_height="44dp"
                    android:layout_marginTop="4dp"
                    android:orientation="horizontal">

                    <TextView
                        android:id="@+id/btnCarGeneric"
                        android:layout_width="0dp"
                        android:layout_height="match_parent"
                        android:layout_marginEnd="6dp"
                        android:layout_weight="1"
                        android:background="@drawable/bg_pill_inactive"
                        android:clickable="true"
                        android:focusable="true"
                        android:gravity="center"
                        android:text="Car"
                        android:textColor="#FFFFFF"
                        android:textSize="17sp"
                        android:textStyle="bold" />

                    <TextView
                        android:id="@+id/btnCarTruck"
                        android:layout_width="0dp"
                        android:layout_height="match_parent"
                        android:layout_marginEnd="6dp"
                        android:layout_weight="1"
                        android:background="@drawable/bg_pill_inactive"
                        android:clickable="true"
                        android:focusable="true"
                        android:gravity="center"
                        android:text="Truck"
                        android:textColor="#FFFFFF"
                        android:textSize="17sp"
                        android:textStyle="bold" />

                    <TextView
                        android:id="@+id/btnCarSuv"
                        android:layout_width="0dp"
                        android:layout_height="match_parent"
                        android:layout_marginEnd="6dp"
                        android:layout_weight="1"
                        android:background="@drawable/bg_pill_inactive"
                        android:clickable="true"
                        android:focusable="true"
                        android:gravity="center"
                        android:text="SUV"
                        android:textColor="#FFFFFF"
                        android:textSize="17sp"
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
                        android:textSize="17sp"
                        android:textStyle="bold" />
                </LinearLayout>

                <View
                    android:layout_width="match_parent"
                    android:layout_height="0dp"
                    android:layout_weight="1" />

                <!-- Vehicle Colour -->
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
                        android:text="VEHICLE COLOUR"
                        android:textColor="#D9FFFFFF"
                        android:textSize="15sp"
                        android:textStyle="bold" />

                    <TextView
                        android:id="@+id/txtCarColorLabel"
                        android:layout_width="wrap_content"
                        android:layout_height="wrap_content"
                        android:text="Stock"
                        android:textColor="#B3FFFFFF"
                        android:textSize="14sp"
                        android:textStyle="bold" />
                </LinearLayout>

                <LinearLayout
                    android:layout_width="match_parent"
                    android:layout_height="46dp"
                    android:layout_marginTop="4dp"
                    android:gravity="center_vertical"
                    android:orientation="horizontal">

                    <FrameLayout android:layout_width="0dp" android:layout_height="match_parent" android:layout_weight="1">
                        <View android:id="@+id/btnCarColor0" android:layout_width="36dp" android:layout_height="36dp" android:layout_gravity="center" android:clickable="true" android:focusable="true" />
                    </FrameLayout>
                    <FrameLayout android:layout_width="0dp" android:layout_height="match_parent" android:layout_weight="1">
                        <View android:id="@+id/btnCarColor1" android:layout_width="36dp" android:layout_height="36dp" android:layout_gravity="center" android:clickable="true" android:focusable="true" />
                    </FrameLayout>
                    <FrameLayout android:layout_width="0dp" android:layout_height="match_parent" android:layout_weight="1">
                        <View android:id="@+id/btnCarColor2" android:layout_width="36dp" android:layout_height="36dp" android:layout_gravity="center" android:clickable="true" android:focusable="true" />
                    </FrameLayout>
                    <FrameLayout android:layout_width="0dp" android:layout_height="match_parent" android:layout_weight="1">
                        <View android:id="@+id/btnCarColor3" android:layout_width="36dp" android:layout_height="36dp" android:layout_gravity="center" android:clickable="true" android:focusable="true" />
                    </FrameLayout>
                    <FrameLayout android:layout_width="0dp" android:layout_height="match_parent" android:layout_weight="1">
                        <View android:id="@+id/btnCarColor4" android:layout_width="36dp" android:layout_height="36dp" android:layout_gravity="center" android:clickable="true" android:focusable="true" />
                    </FrameLayout>
                    <FrameLayout android:layout_width="0dp" android:layout_height="match_parent" android:layout_weight="1">
                        <View android:id="@+id/btnCarColor5" android:layout_width="36dp" android:layout_height="36dp" android:layout_gravity="center" android:clickable="true" android:focusable="true" />
                    </FrameLayout>
                    <FrameLayout android:layout_width="0dp" android:layout_height="match_parent" android:layout_weight="1">
                        <View android:id="@+id/btnCarColor6" android:layout_width="36dp" android:layout_height="36dp" android:layout_gravity="center" android:clickable="true" android:focusable="true" />
                    </FrameLayout>
                    <FrameLayout android:layout_width="0dp" android:layout_height="match_parent" android:layout_weight="1">
                        <View android:id="@+id/btnCarColor7" android:layout_width="36dp" android:layout_height="36dp" android:layout_gravity="center" android:clickable="true" android:focusable="true" />
                    </FrameLayout>
                    <FrameLayout android:layout_width="0dp" android:layout_height="match_parent" android:layout_weight="1">
                        <View android:id="@+id/btnCarColor8" android:layout_width="36dp" android:layout_height="36dp" android:layout_gravity="center" android:clickable="true" android:focusable="true" />
                    </FrameLayout>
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
                    android:textColor="#D9FFFFFF"
                    android:textSize="15sp"
                    android:textStyle="bold" />

                <LinearLayout
                    android:id="@+id/btnOpenDockIcons"
                    android:layout_width="match_parent"
                    android:layout_height="46dp"
                    android:layout_marginTop="4dp"
                    android:background="@drawable/bg_pill_inactive"
                    android:clickable="true"
                    android:focusable="true"
                    android:gravity="center"
                    android:orientation="horizontal"
                    android:paddingHorizontal="16dp">

                    <ImageView
                        android:layout_width="22dp"
                        android:layout_height="22dp"
                        android:contentDescription="Dock Icons"
                        android:src="@drawable/ic_dock_apps" />

                    <TextView
                        android:layout_width="wrap_content"
                        android:layout_height="wrap_content"
                        android:layout_marginStart="10dp"
                        android:text="Change Dock Icons (Material Icons)"
                        android:textColor="#FFFFFF"
                        android:textSize="18sp"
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
                android:padding="18dp">

                <!-- Color Theme -->
                <TextView
                    android:layout_width="wrap_content"
                    android:layout_height="wrap_content"
                    android:fontFamily="monospace"
                    android:text="COLOR THEME"
                    android:textColor="#D9FFFFFF"
                    android:textSize="16sp"
                    android:textStyle="bold" />

                <LinearLayout
                    android:layout_width="match_parent"
                    android:layout_height="64dp"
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
                            android:layout_width="18dp"
                            android:layout_height="18dp" />

                        <TextView
                            android:id="@+id/txtTheme0"
                            android:layout_width="0dp"
                            android:layout_height="wrap_content"
                            android:layout_marginStart="10dp"
                            android:layout_weight="1"
                            android:ellipsize="end"
                            android:maxLines="2"
                            android:text="${xmlEscape(top4Themes[0].name)}"
                            android:textColor="#FFFFFF"
                            android:textSize="17sp"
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
                            android:layout_width="18dp"
                            android:layout_height="18dp" />

                        <TextView
                            android:id="@+id/txtTheme1"
                            android:layout_width="0dp"
                            android:layout_height="wrap_content"
                            android:layout_marginStart="10dp"
                            android:layout_weight="1"
                            android:ellipsize="end"
                            android:maxLines="2"
                            android:text="${xmlEscape(top4Themes[1].name)}"
                            android:textColor="#FFFFFF"
                            android:textSize="17sp"
                            android:textStyle="bold" />
                    </LinearLayout>
                </LinearLayout>

                <LinearLayout
                    android:layout_width="match_parent"
                    android:layout_height="64dp"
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
                            android:layout_width="18dp"
                            android:layout_height="18dp" />

                        <TextView
                            android:id="@+id/txtTheme2"
                            android:layout_width="0dp"
                            android:layout_height="wrap_content"
                            android:layout_marginStart="10dp"
                            android:layout_weight="1"
                            android:ellipsize="end"
                            android:maxLines="2"
                            android:text="${xmlEscape(top4Themes[2].name)}"
                            android:textColor="#FFFFFF"
                            android:textSize="17sp"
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
                            android:layout_width="18dp"
                            android:layout_height="18dp" />

                        <TextView
                            android:id="@+id/txtTheme3"
                            android:layout_width="0dp"
                            android:layout_height="wrap_content"
                            android:layout_marginStart="10dp"
                            android:layout_weight="1"
                            android:ellipsize="end"
                            android:maxLines="2"
                            android:text="${xmlEscape(top4Themes[3].name)}"
                            android:textColor="#FFFFFF"
                            android:textSize="17sp"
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
                        android:textColor="#D9FFFFFF"
                        android:textSize="16sp"
                        android:textStyle="bold" />

                    <TextView
                        android:id="@+id/txtSettingsVersion"
                        android:layout_width="wrap_content"
                        android:layout_height="wrap_content"
                        android:fontFamily="monospace"
                        android:text="v1.0.0"
                        android:textColor="#E6FFFFFF"
                        android:textSize="16sp"
                        android:textStyle="bold" />

                    <TextView
                        android:id="@+id/btnEditGithubRepo"
                        android:layout_width="wrap_content"
                        android:layout_height="wrap_content"
                        android:layout_marginStart="14dp"
                        android:clickable="true"
                        android:focusable="true"
                        android:paddingHorizontal="8dp"
                        android:paddingVertical="4dp"
                        android:text="Edit Repo"
                        android:textColor="#7DD3FC"
                        android:textSize="16sp"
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
                    android:textColor="#B3FFFFFF"
                    android:textSize="15sp" />

                <TextView
                    android:id="@+id/btnCheckGithubUpdate"
                    android:layout_width="match_parent"
                    android:layout_height="56dp"
                    android:layout_marginTop="10dp"
                    android:background="@drawable/bg_pill_active"
                    android:clickable="true"
                    android:focusable="true"
                    android:gravity="center"
                    android:text="Check GitHub for Update"
                    android:textColor="#1E1B4B"
                    android:textSize="20sp"
                    android:textStyle="bold" />
            </LinearLayout>
        </LinearLayout>

        <!-- Compact Head-Unit Utilities Strip -->
        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="52dp"
            android:layout_marginTop="12dp"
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
                android:textColor="#F2FFFFFF"
                android:textSize="17sp"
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
                android:textColor="#F2FFFFFF"
                android:textSize="17sp"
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
                android:textColor="#F2FFFFFF"
                android:textSize="17sp"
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
                android:textColor="#F2FFFFFF"
                android:textSize="17sp"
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
                android:textColor="#F2FFFFFF"
                android:textSize="17sp"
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

    <!-- Full-Screen Solid Phone Dialer & Phonebook Overlay -->
    <LinearLayout
        android:id="@+id/phoneOverlay"
        android:layout_width="match_parent"
        android:layout_height="match_parent"
        android:background="${overlayBgHex}"
        android:clickable="true"
        android:elevation="16dp"
        android:focusable="true"
        android:orientation="vertical"
        android:padding="18dp"
        android:visibility="gone">

        <!-- Phone Header: Status + 4 Tabs + BT Settings + Close -->
        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="52dp"
            android:gravity="center_vertical"
            android:orientation="horizontal">

            <ImageView
                android:layout_width="26dp"
                android:layout_height="26dp"
                android:contentDescription="Phone"
                android:src="@drawable/ic_dock_phone" />

            <TextView
                android:layout_width="wrap_content"
                android:layout_height="wrap_content"
                android:layout_marginStart="10dp"
                android:text="Phone"
                android:textColor="#FFFFFF"
                android:textSize="24sp"
                android:textStyle="bold" />

            <TextView
                android:id="@+id/txtPhoneConnectedSub"
                android:layout_width="0dp"
                android:layout_height="wrap_content"
                android:layout_marginStart="10dp"
                android:layout_marginEnd="12dp"
                android:layout_weight="1"
                android:ellipsize="end"
                android:maxLines="1"
                android:text="·  Not Connected"
                android:textColor="#CCFFFFFF"
                android:textSize="17sp" />

            <TextView
                android:id="@+id/tabPhoneDialer"
                android:layout_width="wrap_content"
                android:layout_height="46dp"
                android:layout_marginEnd="8dp"
                android:background="@drawable/bg_pill_active"
                android:clickable="true"
                android:focusable="true"
                android:gravity="center"
                android:paddingHorizontal="18dp"
                android:text="Dialer"
                android:textColor="#1E1B4B"
                android:textSize="17sp"
                android:textStyle="bold" />

            <TextView
                android:id="@+id/tabPhoneFavorites"
                android:layout_width="wrap_content"
                android:layout_height="46dp"
                android:layout_marginEnd="8dp"
                android:background="@drawable/bg_pill_inactive"
                android:clickable="true"
                android:focusable="true"
                android:gravity="center"
                android:paddingHorizontal="18dp"
                android:text="Favorites"
                android:textColor="#E6FFFFFF"
                android:textSize="17sp"
                android:textStyle="bold" />

            <TextView
                android:id="@+id/tabPhoneContacts"
                android:layout_width="wrap_content"
                android:layout_height="46dp"
                android:layout_marginEnd="8dp"
                android:background="@drawable/bg_pill_inactive"
                android:clickable="true"
                android:focusable="true"
                android:gravity="center"
                android:paddingHorizontal="18dp"
                android:text="Phonebook"
                android:textColor="#E6FFFFFF"
                android:textSize="17sp"
                android:textStyle="bold" />

            <TextView
                android:id="@+id/tabPhoneRecents"
                android:layout_width="wrap_content"
                android:layout_height="46dp"
                android:layout_marginEnd="12dp"
                android:background="@drawable/bg_pill_inactive"
                android:clickable="true"
                android:focusable="true"
                android:gravity="center"
                android:paddingHorizontal="18dp"
                android:text="Recents"
                android:textColor="#E6FFFFFF"
                android:textSize="17sp"
                android:textStyle="bold" />

            <TextView
                android:id="@+id/btnPhoneBtSettings"
                android:layout_width="wrap_content"
                android:layout_height="46dp"
                android:layout_marginEnd="8dp"
                android:background="@drawable/bg_pill_inactive"
                android:clickable="true"
                android:focusable="true"
                android:gravity="center"
                android:paddingHorizontal="16dp"
                android:text="BT Settings"
                android:textColor="#FFFFFF"
                android:textSize="16sp"
                android:textStyle="bold" />

            <TextView
                android:id="@+id/btnClosePhone"
                android:layout_width="wrap_content"
                android:layout_height="46dp"
                android:background="@drawable/bg_pill_active"
                android:clickable="true"
                android:focusable="true"
                android:gravity="center"
                android:paddingHorizontal="20dp"
                android:text="✕  Close"
                android:textColor="#1E1B4B"
                android:textSize="17sp"
                android:textStyle="bold" />
        </LinearLayout>

        <!-- Body: 4 Switchable Panels -->
        <FrameLayout
            android:layout_width="match_parent"
            android:layout_height="0dp"
            android:layout_marginTop="14dp"
            android:layout_weight="1">

            <!-- TAB 1: DIALER (Split Landscape Keypad) -->
            <LinearLayout
                android:id="@+id/panelPhoneDialer"
                android:layout_width="match_parent"
                android:layout_height="match_parent"
                android:orientation="horizontal">

                <!-- Left Readout & Call Controls -->
                <LinearLayout
                    android:layout_width="0dp"
                    android:layout_height="match_parent"
                    android:layout_marginEnd="16dp"
                    android:layout_weight="46"
                    android:orientation="vertical">

                    <LinearLayout
                        android:id="@+id/phoneDialerDisplayCard"
                        android:layout_width="match_parent"
                        android:layout_height="0dp"
                        android:layout_weight="1"
                        android:background="@drawable/bg_settings_card"
                        android:gravity="center"
                        android:orientation="vertical"
                        android:padding="20dp">

                        <TextView
                            android:id="@+id/txtDialedNumber"
                            android:layout_width="match_parent"
                            android:layout_height="wrap_content"
                            android:ellipsize="start"
                            android:fontFamily="monospace"
                            android:gravity="center"
                            android:hint="Enter number"
                            android:maxLines="1"
                            android:text=""
                            android:textColor="#FFFFFF"
                            android:textColorHint="#66FFFFFF"
                            android:textSize="34sp"
                            android:textStyle="bold" />

                        <TextView
                            android:id="@+id/txtDialerMatch"
                            android:layout_width="match_parent"
                            android:layout_height="wrap_content"
                            android:layout_marginTop="10dp"
                            android:ellipsize="end"
                            android:gravity="center"
                            android:maxLines="1"
                            android:text="Tap digits to dial via Bluetooth"
                            android:textColor="#CCFFFFFF"
                            android:textSize="18sp" />
                    </LinearLayout>

                    <LinearLayout
                        android:layout_width="match_parent"
                        android:layout_height="58dp"
                        android:layout_marginTop="12dp"
                        android:orientation="horizontal">

                        <TextView
                            android:id="@+id/btnDialBackspace"
                            android:layout_width="0dp"
                            android:layout_height="match_parent"
                            android:layout_marginEnd="10dp"
                            android:layout_weight="1"
                            android:background="@drawable/bg_pill_inactive"
                            android:clickable="true"
                            android:focusable="true"
                            android:gravity="center"
                            android:text="⌫  Delete"
                            android:textColor="#FFFFFF"
                            android:textSize="18sp"
                            android:textStyle="bold" />

                        <TextView
                            android:id="@+id/btnDialSaveFav"
                            android:layout_width="0dp"
                            android:layout_height="match_parent"
                            android:layout_weight="1"
                            android:background="@drawable/bg_pill_inactive"
                            android:clickable="true"
                            android:focusable="true"
                            android:gravity="center"
                            android:text="★  Save Favorite"
                            android:textColor="#FFFFFF"
                            android:textSize="18sp"
                            android:textStyle="bold" />
                    </LinearLayout>

                    <LinearLayout
                        android:id="@+id/btnDialCall"
                        android:layout_width="match_parent"
                        android:layout_height="72dp"
                        android:layout_marginTop="12dp"
                        android:background="@drawable/bg_call_button"
                        android:clickable="true"
                        android:focusable="true"
                        android:gravity="center"
                        android:orientation="horizontal">

                        <ImageView
                            android:layout_width="28dp"
                            android:layout_height="28dp"
                            android:contentDescription="Call"
                            android:src="@drawable/ic_dock_phone" />

                        <TextView
                            android:layout_width="wrap_content"
                            android:layout_height="wrap_content"
                            android:layout_marginStart="12dp"
                            android:text="Call"
                            android:textColor="#FFFFFF"
                            android:textSize="24sp"
                            android:textStyle="bold" />
                    </LinearLayout>
                </LinearLayout>

                <!-- Right Oversized 3x4 Car Keypad -->
                <LinearLayout
                    android:layout_width="0dp"
                    android:layout_height="match_parent"
                    android:layout_weight="54"
                    android:orientation="vertical">

                    <!-- Row 1: 1 2 3 -->
                    <LinearLayout
                        android:layout_width="match_parent"
                        android:layout_height="0dp"
                        android:layout_marginBottom="10dp"
                        android:layout_weight="1"
                        android:orientation="horizontal">

                        <LinearLayout
                            android:id="@+id/btnKey1"
                            android:layout_width="0dp"
                            android:layout_height="match_parent"
                            android:layout_marginEnd="10dp"
                            android:layout_weight="1"
                            android:background="@drawable/bg_pill_inactive"
                            android:clickable="true"
                            android:focusable="true"
                            android:gravity="center"
                            android:orientation="vertical">
                            <TextView android:layout_width="wrap_content" android:layout_height="wrap_content" android:text="1" android:textColor="#FFFFFF" android:textSize="30sp" android:textStyle="bold" />
                            <TextView android:layout_width="wrap_content" android:layout_height="wrap_content" android:text=" " android:textColor="#99FFFFFF" android:textSize="12sp" />
                        </LinearLayout>

                        <LinearLayout
                            android:id="@+id/btnKey2"
                            android:layout_width="0dp"
                            android:layout_height="match_parent"
                            android:layout_marginEnd="10dp"
                            android:layout_weight="1"
                            android:background="@drawable/bg_pill_inactive"
                            android:clickable="true"
                            android:focusable="true"
                            android:gravity="center"
                            android:orientation="vertical">
                            <TextView android:layout_width="wrap_content" android:layout_height="wrap_content" android:text="2" android:textColor="#FFFFFF" android:textSize="30sp" android:textStyle="bold" />
                            <TextView android:layout_width="wrap_content" android:layout_height="wrap_content" android:text="ABC" android:textColor="#99FFFFFF" android:textSize="12sp" />
                        </LinearLayout>

                        <LinearLayout
                            android:id="@+id/btnKey3"
                            android:layout_width="0dp"
                            android:layout_height="match_parent"
                            android:layout_weight="1"
                            android:background="@drawable/bg_pill_inactive"
                            android:clickable="true"
                            android:focusable="true"
                            android:gravity="center"
                            android:orientation="vertical">
                            <TextView android:layout_width="wrap_content" android:layout_height="wrap_content" android:text="3" android:textColor="#FFFFFF" android:textSize="30sp" android:textStyle="bold" />
                            <TextView android:layout_width="wrap_content" android:layout_height="wrap_content" android:text="DEF" android:textColor="#99FFFFFF" android:textSize="12sp" />
                        </LinearLayout>
                    </LinearLayout>

                    <!-- Row 2: 4 5 6 -->
                    <LinearLayout
                        android:layout_width="match_parent"
                        android:layout_height="0dp"
                        android:layout_marginBottom="10dp"
                        android:layout_weight="1"
                        android:orientation="horizontal">

                        <LinearLayout
                            android:id="@+id/btnKey4"
                            android:layout_width="0dp"
                            android:layout_height="match_parent"
                            android:layout_marginEnd="10dp"
                            android:layout_weight="1"
                            android:background="@drawable/bg_pill_inactive"
                            android:clickable="true"
                            android:focusable="true"
                            android:gravity="center"
                            android:orientation="vertical">
                            <TextView android:layout_width="wrap_content" android:layout_height="wrap_content" android:text="4" android:textColor="#FFFFFF" android:textSize="30sp" android:textStyle="bold" />
                            <TextView android:layout_width="wrap_content" android:layout_height="wrap_content" android:text="GHI" android:textColor="#99FFFFFF" android:textSize="12sp" />
                        </LinearLayout>

                        <LinearLayout
                            android:id="@+id/btnKey5"
                            android:layout_width="0dp"
                            android:layout_height="match_parent"
                            android:layout_marginEnd="10dp"
                            android:layout_weight="1"
                            android:background="@drawable/bg_pill_inactive"
                            android:clickable="true"
                            android:focusable="true"
                            android:gravity="center"
                            android:orientation="vertical">
                            <TextView android:layout_width="wrap_content" android:layout_height="wrap_content" android:text="5" android:textColor="#FFFFFF" android:textSize="30sp" android:textStyle="bold" />
                            <TextView android:layout_width="wrap_content" android:layout_height="wrap_content" android:text="JKL" android:textColor="#99FFFFFF" android:textSize="12sp" />
                        </LinearLayout>

                        <LinearLayout
                            android:id="@+id/btnKey6"
                            android:layout_width="0dp"
                            android:layout_height="match_parent"
                            android:layout_weight="1"
                            android:background="@drawable/bg_pill_inactive"
                            android:clickable="true"
                            android:focusable="true"
                            android:gravity="center"
                            android:orientation="vertical">
                            <TextView android:layout_width="wrap_content" android:layout_height="wrap_content" android:text="6" android:textColor="#FFFFFF" android:textSize="30sp" android:textStyle="bold" />
                            <TextView android:layout_width="wrap_content" android:layout_height="wrap_content" android:text="MNO" android:textColor="#99FFFFFF" android:textSize="12sp" />
                        </LinearLayout>
                    </LinearLayout>

                    <!-- Row 3: 7 8 9 -->
                    <LinearLayout
                        android:layout_width="match_parent"
                        android:layout_height="0dp"
                        android:layout_marginBottom="10dp"
                        android:layout_weight="1"
                        android:orientation="horizontal">

                        <LinearLayout
                            android:id="@+id/btnKey7"
                            android:layout_width="0dp"
                            android:layout_height="match_parent"
                            android:layout_marginEnd="10dp"
                            android:layout_weight="1"
                            android:background="@drawable/bg_pill_inactive"
                            android:clickable="true"
                            android:focusable="true"
                            android:gravity="center"
                            android:orientation="vertical">
                            <TextView android:layout_width="wrap_content" android:layout_height="wrap_content" android:text="7" android:textColor="#FFFFFF" android:textSize="30sp" android:textStyle="bold" />
                            <TextView android:layout_width="wrap_content" android:layout_height="wrap_content" android:text="PQRS" android:textColor="#99FFFFFF" android:textSize="12sp" />
                        </LinearLayout>

                        <LinearLayout
                            android:id="@+id/btnKey8"
                            android:layout_width="0dp"
                            android:layout_height="match_parent"
                            android:layout_marginEnd="10dp"
                            android:layout_weight="1"
                            android:background="@drawable/bg_pill_inactive"
                            android:clickable="true"
                            android:focusable="true"
                            android:gravity="center"
                            android:orientation="vertical">
                            <TextView android:layout_width="wrap_content" android:layout_height="wrap_content" android:text="8" android:textColor="#FFFFFF" android:textSize="30sp" android:textStyle="bold" />
                            <TextView android:layout_width="wrap_content" android:layout_height="wrap_content" android:text="TUV" android:textColor="#99FFFFFF" android:textSize="12sp" />
                        </LinearLayout>

                        <LinearLayout
                            android:id="@+id/btnKey9"
                            android:layout_width="0dp"
                            android:layout_height="match_parent"
                            android:layout_weight="1"
                            android:background="@drawable/bg_pill_inactive"
                            android:clickable="true"
                            android:focusable="true"
                            android:gravity="center"
                            android:orientation="vertical">
                            <TextView android:layout_width="wrap_content" android:layout_height="wrap_content" android:text="9" android:textColor="#FFFFFF" android:textSize="30sp" android:textStyle="bold" />
                            <TextView android:layout_width="wrap_content" android:layout_height="wrap_content" android:text="WXYZ" android:textColor="#99FFFFFF" android:textSize="12sp" />
                        </LinearLayout>
                    </LinearLayout>

                    <!-- Row 4: * 0/+ # -->
                    <LinearLayout
                        android:layout_width="match_parent"
                        android:layout_height="0dp"
                        android:layout_weight="1"
                        android:orientation="horizontal">

                        <LinearLayout
                            android:id="@+id/btnKeyStar"
                            android:layout_width="0dp"
                            android:layout_height="match_parent"
                            android:layout_marginEnd="10dp"
                            android:layout_weight="1"
                            android:background="@drawable/bg_pill_inactive"
                            android:clickable="true"
                            android:focusable="true"
                            android:gravity="center"
                            android:orientation="vertical">
                            <TextView android:layout_width="wrap_content" android:layout_height="wrap_content" android:text="*" android:textColor="#FFFFFF" android:textSize="32sp" android:textStyle="bold" />
                        </LinearLayout>

                        <LinearLayout
                            android:id="@+id/btnKey0"
                            android:layout_width="0dp"
                            android:layout_height="match_parent"
                            android:layout_marginEnd="10dp"
                            android:layout_weight="1"
                            android:background="@drawable/bg_pill_inactive"
                            android:clickable="true"
                            android:focusable="true"
                            android:gravity="center"
                            android:orientation="vertical">
                            <TextView android:layout_width="wrap_content" android:layout_height="wrap_content" android:text="0" android:textColor="#FFFFFF" android:textSize="30sp" android:textStyle="bold" />
                            <TextView android:layout_width="wrap_content" android:layout_height="wrap_content" android:text="+" android:textColor="#99FFFFFF" android:textSize="13sp" />
                        </LinearLayout>

                        <LinearLayout
                            android:id="@+id/btnKeyHash"
                            android:layout_width="0dp"
                            android:layout_height="match_parent"
                            android:layout_weight="1"
                            android:background="@drawable/bg_pill_inactive"
                            android:clickable="true"
                            android:focusable="true"
                            android:gravity="center"
                            android:orientation="vertical">
                            <TextView android:layout_width="wrap_content" android:layout_height="wrap_content" android:text="#" android:textColor="#FFFFFF" android:textSize="30sp" android:textStyle="bold" />
                        </LinearLayout>
                    </LinearLayout>
                </LinearLayout>
            </LinearLayout>

            <!-- TAB 2: FAVORITES (3-Column Speed-Dial Grid) -->
            <LinearLayout
                android:id="@+id/panelPhoneFavorites"
                android:layout_width="match_parent"
                android:layout_height="match_parent"
                android:orientation="vertical"
                android:visibility="gone">

                <LinearLayout
                    android:layout_width="match_parent"
                    android:layout_height="48dp"
                    android:layout_marginBottom="10dp"
                    android:gravity="center_vertical"
                    android:orientation="horizontal">

                    <TextView
                        android:layout_width="0dp"
                        android:layout_height="wrap_content"
                        android:layout_weight="1"
                        android:text="Tap any favorite to call immediately · Long-press to remove"
                        android:textColor="#CCFFFFFF"
                        android:textSize="16sp" />

                    <TextView
                        android:id="@+id/btnAddFavorite"
                        android:layout_width="wrap_content"
                        android:layout_height="46dp"
                        android:background="@drawable/bg_pill_active"
                        android:clickable="true"
                        android:focusable="true"
                        android:gravity="center"
                        android:paddingHorizontal="18dp"
                        android:text="+  Add Favorite"
                        android:textColor="#1E1B4B"
                        android:textSize="16sp"
                        android:textStyle="bold" />
                </LinearLayout>

                <TextView
                    android:id="@+id/txtFavoritesEmpty"
                    android:layout_width="match_parent"
                    android:layout_height="wrap_content"
                    android:gravity="center"
                    android:padding="40dp"
                    android:text="No favorites saved yet · Star any contact in Phonebook or tap + Add Favorite"
                    android:textColor="#B3FFFFFF"
                    android:textSize="18sp"
                    android:visibility="gone" />

                <androidx.recyclerview.widget.RecyclerView
                    android:id="@+id/recyclerPhoneFavorites"
                    android:layout_width="match_parent"
                    android:layout_height="0dp"
                    android:layout_weight="1" />
            </LinearLayout>

            <!-- TAB 3: PHONEBOOK (Searchable Contacts) -->
            <LinearLayout
                android:id="@+id/panelPhoneContacts"
                android:layout_width="match_parent"
                android:layout_height="match_parent"
                android:orientation="vertical"
                android:visibility="gone">

                <LinearLayout
                    android:layout_width="match_parent"
                    android:layout_height="52dp"
                    android:layout_marginBottom="10dp"
                    android:gravity="center_vertical"
                    android:orientation="horizontal">

                    <EditText
                        android:id="@+id/editContactSearch"
                        android:layout_width="0dp"
                        android:layout_height="match_parent"
                        android:layout_marginEnd="10dp"
                        android:layout_weight="1"
                        android:background="@drawable/bg_pill_inactive"
                        android:hint="Search name or phone number..."
                        android:imeOptions="actionSearch"
                        android:inputType="text"
                        android:maxLines="1"
                        android:paddingHorizontal="16dp"
                        android:textColor="#FFFFFF"
                        android:textColorHint="#80FFFFFF"
                        android:textSize="18sp" />

                    <TextView
                        android:id="@+id/btnContactsGrantPerm"
                        android:layout_width="wrap_content"
                        android:layout_height="48dp"
                        android:layout_marginEnd="10dp"
                        android:background="@drawable/bg_pill_active"
                        android:clickable="true"
                        android:focusable="true"
                        android:gravity="center"
                        android:paddingHorizontal="16dp"
                        android:text="Sync Contacts"
                        android:textColor="#1E1B4B"
                        android:textSize="16sp"
                        android:textStyle="bold"
                        android:visibility="gone" />

                    <TextView
                        android:id="@+id/btnContactsAddCustom"
                        android:layout_width="wrap_content"
                        android:layout_height="48dp"
                        android:background="@drawable/bg_pill_inactive"
                        android:clickable="true"
                        android:focusable="true"
                        android:gravity="center"
                        android:paddingHorizontal="16dp"
                        android:text="+  Add Contact"
                        android:textColor="#FFFFFF"
                        android:textSize="16sp"
                        android:textStyle="bold" />
                </LinearLayout>

                <TextView
                    android:id="@+id/txtContactsEmpty"
                    android:layout_width="match_parent"
                    android:layout_height="wrap_content"
                    android:gravity="center"
                    android:padding="40dp"
                    android:text="No contacts found yet"
                    android:textColor="#B3FFFFFF"
                    android:textSize="18sp"
                    android:visibility="gone" />

                <androidx.recyclerview.widget.RecyclerView
                    android:id="@+id/recyclerPhoneContacts"
                    android:layout_width="match_parent"
                    android:layout_height="0dp"
                    android:layout_weight="1" />
            </LinearLayout>

            <!-- TAB 4: RECENT CALLS -->
            <LinearLayout
                android:id="@+id/panelPhoneRecents"
                android:layout_width="match_parent"
                android:layout_height="match_parent"
                android:orientation="vertical"
                android:visibility="gone">

                <LinearLayout
                    android:layout_width="match_parent"
                    android:layout_height="48dp"
                    android:layout_marginBottom="10dp"
                    android:gravity="center_vertical"
                    android:orientation="horizontal">

                    <TextView
                        android:layout_width="0dp"
                        android:layout_height="wrap_content"
                        android:layout_weight="1"
                        android:text="Tap any recent call to redial immediately via Bluetooth"
                        android:textColor="#CCFFFFFF"
                        android:textSize="16sp" />

                    <TextView
                        android:id="@+id/btnRecentsGrantPerm"
                        android:layout_width="wrap_content"
                        android:layout_height="46dp"
                        android:background="@drawable/bg_pill_active"
                        android:clickable="true"
                        android:focusable="true"
                        android:gravity="center"
                        android:paddingHorizontal="16dp"
                        android:text="Load Call Log"
                        android:textColor="#1E1B4B"
                        android:textSize="16sp"
                        android:textStyle="bold"
                        android:visibility="gone" />
                </LinearLayout>

                <TextView
                    android:id="@+id/txtRecentsEmpty"
                    android:layout_width="match_parent"
                    android:layout_height="wrap_content"
                    android:gravity="center"
                    android:padding="40dp"
                    android:text="No recent calls yet · Calls placed from this launcher appear here automatically"
                    android:textColor="#B3FFFFFF"
                    android:textSize="18sp"
                    android:visibility="gone" />

                <androidx.recyclerview.widget.RecyclerView
                    android:id="@+id/recyclerPhoneRecents"
                    android:layout_width="match_parent"
                    android:layout_height="0dp"
                    android:layout_weight="1" />
            </LinearLayout>
        </FrameLayout>
    </LinearLayout>

    <!-- BUILT-IN FULL-SCREEN BLUETOOTH MUSIC PLAYER OVERLAY (Borderless, Multi-Line Title, Reactive Visualizer) -->
    <LinearLayout
        android:id="@+id/btMusicOverlay"
        android:layout_width="match_parent"
        android:layout_height="match_parent"
        android:background="@drawable/bg_wallpaper_stock"
        android:clickable="true"
        android:focusable="true"
        android:orientation="vertical"
        android:paddingHorizontal="36dp"
        android:paddingTop="24dp"
        android:paddingBottom="28dp"
        android:visibility="gone">

        <!-- Header Bar -->
        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="52dp"
            android:gravity="center_vertical"
            android:orientation="horizontal">

            <ImageView
                android:layout_width="38dp"
                android:layout_height="38dp"
                android:contentDescription="Bluetooth Music"
                android:src="@drawable/ic_bt_music_header" />

            <TextView
                android:id="@+id/txtBtMusicConnected"
                android:layout_width="0dp"
                android:layout_height="wrap_content"
                android:layout_marginStart="14dp"
                android:layout_marginEnd="16dp"
                android:layout_weight="1"
                android:ellipsize="end"
                android:singleLine="true"
                android:text="Not Connected"
                android:textColor="#FFFFFF"
                android:textSize="26sp"
                android:textStyle="bold" />

            <TextView
                android:id="@+id/btnBtMusicClose"
                android:layout_width="wrap_content"
                android:layout_height="44dp"
                android:background="@drawable/bg_pill_inactive"
                android:clickable="true"
                android:focusable="true"
                android:gravity="center"
                android:paddingHorizontal="18dp"
                android:text="Close"
                android:textColor="#FFFFFF"
                android:textSize="16sp"
                android:textStyle="bold" />
        </LinearLayout>

        <!-- Main Hero Split: Left Reactive Visualizer + Right Multi-Line Song Metadata -->
        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="0dp"
            android:layout_marginTop="24dp"
            android:layout_marginBottom="20dp"
            android:layout_weight="1"
            android:gravity="center_vertical"
            android:orientation="horizontal">

            <!-- Left Visualizer Showcase Card (Replaces Spinning Record) -->
            <FrameLayout
                android:id="@+id/btMusicVisualCard"
                android:layout_width="0dp"
                android:layout_height="match_parent"
                android:layout_marginEnd="34dp"
                android:layout_weight="42"
                android:background="@drawable/bg_music_card"
                android:padding="24dp">

                <${cfg.packageId}.AudioVisualizerView
                    android:id="@+id/btMusicVisualizer"
                    android:layout_width="match_parent"
                    android:layout_height="match_parent"
                    android:layout_marginTop="4dp"
                    android:layout_marginBottom="4dp" />
            </FrameLayout>

            <!-- Right Metadata Column: Large Wrapping Song Title, Album & Artist -->
            <LinearLayout
                android:layout_width="0dp"
                android:layout_height="wrap_content"
                android:layout_weight="58"
                android:gravity="center_vertical"
                android:orientation="vertical">

                <TextView
                    android:id="@+id/txtBtMusicTitle"
                    android:layout_width="match_parent"
                    android:layout_height="wrap_content"
                    android:ellipsize="end"
                    android:lineSpacingExtra="3dp"
                    android:maxLines="3"
                    android:text="No Media Playing"
                    android:textColor="#FFFFFF"
                    android:textSize="48sp"
                    android:textStyle="bold" />

                <TextView
                    android:id="@+id/txtBtMusicAlbum"
                    android:layout_width="match_parent"
                    android:layout_height="wrap_content"
                    android:layout_marginTop="14dp"
                    android:ellipsize="end"
                    android:maxLines="2"
                    android:text=""
                    android:textColor="#E6FFFFFF"
                    android:textSize="30sp"
                    android:visibility="gone" />

                <TextView
                    android:id="@+id/txtBtMusicArtist"
                    android:layout_width="match_parent"
                    android:layout_height="wrap_content"
                    android:layout_marginTop="10dp"
                    android:ellipsize="end"
                    android:maxLines="2"
                    android:text="Bluetooth Audio Ready"
                    android:textColor="#BFFFFFFF"
                    android:textSize="30sp" />
            </LinearLayout>
        </LinearLayout>

        <!-- Full-Width Playback Progress Bar & Timestamps -->
        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="wrap_content"
            android:orientation="vertical">

            <SeekBar
                android:id="@+id/seekBtMusicProgress"
                android:layout_width="match_parent"
                android:layout_height="32dp"
                android:max="1000"
                android:paddingStart="0dp"
                android:paddingEnd="0dp"
                android:progress="0"
                android:progressDrawable="@drawable/bg_bt_seekbar_progress"
                android:splitTrack="false"
                android:thumb="@drawable/bg_bt_seekbar_thumb" />

            <LinearLayout
                android:layout_width="match_parent"
                android:layout_height="wrap_content"
                android:layout_marginTop="2dp"
                android:orientation="horizontal">

                <TextView
                    android:id="@+id/txtBtMusicElapsed"
                    android:layout_width="0dp"
                    android:layout_height="wrap_content"
                    android:layout_weight="1"
                    android:fontFamily="monospace"
                    android:text="--:--"
                    android:textColor="#E6FFFFFF"
                    android:textSize="24sp"
                    android:textStyle="bold" />

                <TextView
                    android:id="@+id/txtBtMusicDuration"
                    android:layout_width="wrap_content"
                    android:layout_height="wrap_content"
                    android:fontFamily="monospace"
                    android:text="--:--"
                    android:textColor="#E6FFFFFF"
                    android:textSize="24sp"
                    android:textStyle="bold" />
            </LinearLayout>
        </LinearLayout>

        <!-- Large Centered Transport Controls (Prev · Circular Play/Pause · Next) -->
        <LinearLayout
            android:layout_width="match_parent"
            android:layout_height="96dp"
            android:layout_marginTop="12dp"
            android:gravity="center"
            android:orientation="horizontal">

            <ImageButton
                android:id="@+id/btnBtMusicPrev"
                android:layout_width="76dp"
                android:layout_height="76dp"
                android:background="?attr/selectableItemBackgroundBorderless"
                android:contentDescription="Previous Track"
                android:padding="14dp"
                android:scaleType="fitCenter"
                android:src="@drawable/ic_media_prev" />

            <ImageButton
                android:id="@+id/btnBtMusicPlayPause"
                android:layout_width="88dp"
                android:layout_height="88dp"
                android:layout_marginHorizontal="64dp"
                android:background="@drawable/bg_play_circle"
                android:contentDescription="Play or Pause"
                android:padding="20dp"
                android:scaleType="fitCenter"
                android:src="@drawable/ic_media_pause" />

            <ImageButton
                android:id="@+id/btnBtMusicNext"
                android:layout_width="76dp"
                android:layout_height="76dp"
                android:background="?attr/selectableItemBackgroundBorderless"
                android:contentDescription="Next Track"
                android:padding="14dp"
                android:scaleType="fitCenter"
                android:src="@drawable/ic_media_next" />
        </LinearLayout>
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
    {
      path: 'app/src/main/res/drawable/bg_call_button.xml',
      content: `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android"
    android:shape="rectangle">
    <solid android:color="#10B981" />
    <stroke android:width="1dp" android:color="#40FFFFFF" />
    <corners android:radius="14dp" />
</shape>
`,
    },
    {
      path: 'app/src/main/res/drawable/bg_page_dot_active.xml',
      content: `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android"
    android:shape="rectangle">
    <solid android:color="#FFFFFFFF" />
    <corners android:radius="4dp" />
</shape>
`,
    },
    {
      path: 'app/src/main/res/drawable/bg_page_dot_inactive.xml',
      content: `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android"
    android:shape="oval">
    <solid android:color="#59FFFFFF" />
</shape>
`,
    },
    {
      path: 'app/src/main/res/drawable/bg_bt_seekbar_progress.xml',
      content: `<?xml version="1.0" encoding="utf-8"?>
<layer-list xmlns:android="http://schemas.android.com/apk/res/android">
    <item android:id="@android:id/background" android:gravity="center_vertical">
        <shape android:shape="rectangle">
            <size android:height="6dp" />
            <solid android:color="#33FFFFFF" />
            <corners android:radius="3dp" />
        </shape>
    </item>
    <item android:id="@android:id/progress" android:gravity="center_vertical">
        <clip>
            <shape android:shape="rectangle">
                <size android:height="6dp" />
                <solid android:color="#FFFFFFFF" />
                <corners android:radius="3dp" />
            </shape>
        </clip>
    </item>
</layer-list>
`,
    },
    {
      path: 'app/src/main/res/drawable/bg_bt_seekbar_thumb.xml',
      content: `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android"
    android:shape="oval">
    <size android:width="18dp" android:height="18dp" />
    <solid android:color="#FFFFFFFF" />
    <stroke android:width="2dp" android:color="#40000000" />
</shape>
`,
    },
    {
      path: 'app/src/main/res/drawable/bg_radio_logo_badge.xml',
      content: `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android"
    android:shape="rectangle">
    <solid android:color="#26FFFFFF" />
    <stroke android:width="1dp" android:color="#40FFFFFF" />
    <corners android:radius="14dp" />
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
    {
      path: 'app/src/main/res/drawable/ic_bt_music_header.xml',
      content: `<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="48dp"
    android:height="48dp"
    android:viewportWidth="24"
    android:viewportHeight="24">
    <path
        android:fillColor="${iconFill}"
        android:pathData="M11.15,8.91L7.04,4.8H6.32v5.46L3.02,6.96L2,7.98L6.02,12L2,16.02l1.02,1.02l3.3,-3.3V19.2h0.72l4.11,-4.11L8.06,12L11.15,8.91zM7.76,7.56l1.35,1.35l-1.35,1.35V7.56zM9.11,15.09l-1.35,1.35v-2.7L9.11,15.09z" />
    <path
        android:fillColor="${iconFill}"
        android:pathData="M17,4.8v8.44c-0.47,-0.27 -1.02,-0.44 -1.6,-0.44c-1.77,0 -3.2,1.43 -3.2,3.2s1.43,3.2 3.2,3.2s3.2,-1.43 3.2,-3.2V8h3.2V4.8H17z" />
</vector>
`,
    },
    {
      path: 'app/src/main/res/drawable/ic_weather_sun.xml',
      content: vectorDrawableXml(
        'M6.76,4.84l-1.8,-1.79 -1.41,1.41 1.79,1.79 1.42,-1.41zM4,10.5H1v2h3v-2zM13,0.55h-2V3.5h2V0.55zM20.45,4.46l-1.41,-1.41 -1.79,1.79 1.41,1.41 1.79,-1.79zM17.24,18.16l1.79,1.8 1.41,-1.41 -1.8,-1.79 -1.4,1.4zM20,10.5v2h3v-2h-3zM12,5.5c-3.31,0 -6,2.69 -6,6s2.69,6 6,6 6,-2.69 6,-6 -2.69,-6 -6,-6zM11,22.45h2V19.5h-2v2.95zM3.55,18.54l1.41,1.41 1.79,-1.8 -1.41,-1.41 -1.79,1.8z',
        '#FDE047',
        48
      ),
    },
    {
      path: 'app/src/main/res/drawable/ic_weather_partly_cloudy.xml',
      content: vectorDrawableXml(
        'M6.76,4.84l-1.8,-1.79 -1.41,1.41 1.79,1.79 1.42,-1.41zM13,1h-2v2.95h2V1zM19.35,10.04C18.67,6.59 15.64,4 12,4 9.11,4 6.6,5.64 5.35,8.04 2.34,8.36 0,10.91 0,14c0,3.31 2.69,6 6,6h13c2.76,0 5,-2.24 5,-5 0,-2.64 -2.05,-4.78 -4.65,-4.96z',
        '#E2E8F0',
        48
      ),
    },
    {
      path: 'app/src/main/res/drawable/ic_weather_cloudy.xml',
      content: vectorDrawableXml(
        'M19.35,10.04C18.67,6.59 15.64,4 12,4 9.11,4 6.6,5.64 5.35,8.04 2.34,8.36 0,10.91 0,14c0,3.31 2.69,6 6,6h13c2.76,0 5,-2.24 5,-5 0,-2.64 -2.05,-4.78 -4.65,-4.96z',
        '#CBD5E1',
        48
      ),
    },
    {
      path: 'app/src/main/res/drawable/ic_weather_fog.xml',
      content: vectorDrawableXml(
        'M3,15h18v-2H3v2zM3,19h14v-2H3v2zM3,11h18V9H3v2zM5,5v2h14V5H5z',
        '#CBD5E1',
        48
      ),
    },
    {
      path: 'app/src/main/res/drawable/ic_weather_rain.xml',
      content: vectorDrawableXml(
        'M19.35,8.04C18.67,4.59 15.64,2 12,2 9.11,2 6.6,3.64 5.35,6.04 2.34,6.36 0,8.91 0,12c0,3.31 2.69,6 6,6h13c2.76,0 5,-2.24 5,-5 0,-2.64 -2.05,-4.78 -4.65,-4.96zM8,19l-1.5,3h2l1.5,-3H8zM13,19l-1.5,3h2l1.5,-3H13zM18,19l-1.5,3h2l1.5,-3H18z',
        '#7DD3FC',
        48
      ),
    },
    {
      path: 'app/src/main/res/drawable/ic_weather_storm.xml',
      content: vectorDrawableXml(
        'M19.35,8.04C18.67,4.59 15.64,2 12,2 9.11,2 6.6,3.64 5.35,6.04 2.34,6.36 0,8.91 0,12c0,3.31 2.69,6 6,6h3l-1,4 6,-6h-3l1.5,-3H19c2.76,0 5,-2.24 5,-5 0,-2.64 -2.05,-4.78 -4.65,-4.96z',
        '#FBBF24',
        48
      ),
    },
    {
      path: 'app/src/main/res/drawable/ic_weather_snow.xml',
      content: vectorDrawableXml(
        'M22,11h-4.17l3.24,-3.24 -1.41,-1.42L15,11h-2V9l4.66,-4.66 -1.42,-1.41L13,6.17V2h-2v4.17L7.76,2.93 6.34,4.34 11,9v2H9L4.34,6.34 2.93,7.76 6.17,11H2v2h4.17l-3.24,3.24 1.41,1.42L9,13h2v2l-4.66,4.66 1.42,1.41L11,17.83V22h2v-4.17l3.24,3.24 1.42,-1.41L13,15v-2h2l4.66,4.66 1.41,-1.42L17.83,13H22z',
        '#E0F2FE',
        48
      ),
    },
    {
      path: 'app/src/main/res/drawable/ic_refresh.xml',
      content: vectorDrawableXml(
        'M17.65,6.35C16.2,4.9 14.21,4 12,4c-4.42,0 -7.99,3.58 -7.99,8s3.57,8 7.99,8c3.73,0 6.84,-2.55 7.73,-6h-2.08c-0.82,2.33 -3.04,4 -5.65,4 -3.31,0 -6,-2.69 -6,-6s2.69,-6 6,-6c1.66,0 3.14,0.69 4.22,1.78L13,11h7V4l-2.35,2.35z',
        iconFill,
        32
      ),
    },
    {
      path: 'app/src/main/res/drawable/ic_widget_add.xml',
      content: vectorDrawableXml(
        'M19,13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z',
        iconFill,
        36
      ),
    },
  ];

  const readmeMd = `# ${cfg.appName} (UIS8581A / MCU ZA001 · 1280×720)

Custom automotive Android Home Launcher built for **1280×720 landscape car head units** with a cobalt-violet frosted-glass 3-column dashboard.

## Supported Platforms & Compatibility
- **Primary Target:** **Unisoc UIS8581A** Android car head units with **MCU ZA001** running **HCN** firmware (\`1280×720\` landscape, Android 10–13)
- **Android Requirement:** **Android 7.0+ (API 24+)** (\`minSdk 24\`, \`targetSdk 31\`)
- **Other Compatible Head Units:** Works on most landscape Android car head units (Unisoc UIS7862 / UIS8581A / UIS8141, FYT / SYU, Topway TS10/TS18, QF, Snapdragon, MTK/Allwinner) across landscape resolutions (\`1024×600\`, \`1280×720\`, \`2000×1200\`). Long-press any bottom dock icon or App Drawer item to remap shortcuts for your unit's installed apps.

## Highlights
- **Speedometer & Navigation Card:** Live GPS speed (\`km/h\` or \`mph\`), selectable Generic Car or Fusion graphic, plus in-card map & CoMaps modes
- **Shared Dynamic Bluetooth Music + NavRadio+ Card:** Live metadata, album art, audio visualizer, and background switching when swiping the media card
- **BT Connected Card:** Live Bluetooth connection indicator in the clock column
- **Built-in Launcher Options:** Located in the App Drawer (and pinnable to any bottom dock slot) for units, Classic vs Center Speed layout, themes, car graphic, 49 Material Icons, and GitHub OTA updates
- **7 Customizable Bottom Icon Dock Buttons:** Tap to launch; long-press any dock icon or App Drawer app to customize apps and Material Icons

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
      path: `app/src/main/java/${pkgPath}/AudioVisualizerView.kt`,
      content: audioVisualizerViewKt,
    },
    {
      path: `app/src/main/java/${pkgPath}/PhoneBookManager.kt`,
      content: phoneBookManagerKt,
    },
    {
      path: `app/src/main/java/${pkgPath}/WeatherService.kt`,
      content: weatherServiceKt,
    },
    {
      path: `app/src/main/java/${pkgPath}/CompassDialView.kt`,
      content: compassDialViewKt,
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
