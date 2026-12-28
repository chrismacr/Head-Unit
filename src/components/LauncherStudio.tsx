import React, { useState, useMemo, useEffect } from 'react';
import {
  Download,
  Copy,
  Check,
  Navigation,
  Radio,
  Bluetooth,
  Music,
  Phone,
  LayoutGrid,
  Settings,
  Smartphone,
  Sliders,
  SkipBack,
  Play,
  Pause,
  SkipForward,
  Film,
  X,
  FileCode2,
  ImagePlus,
  Palette,
  Wifi,
  MapPin,
  Car,
  Home,
  Undo2,
  Layers,
  Star,
  Search,
  Delete,
  PhoneOff,
  Plus,
  PhoneOutgoing,
  PhoneIncoming,
  PhoneMissed,
  Sun,
  CloudSun,
  CloudRain,
  RefreshCw,
  Calendar,
  Gauge,
  Compass,
  RotateCcw,
  MoreVertical,
} from 'lucide-react';
import {
  LauncherProjectConfig,
  LauncherPalette,
  CarGraphic,
  CAR_COLOR_PRESETS,
  STOCK_THEME_PRESETS,
  DEFAULT_STOCK_PALETTE,
  derivePaletteFromCoreColors,
  parseAndroidColorsXml,
  DockIconKey,
  MATERIAL_DOCK_ICONS,
  DOCK_APP_PRESETS,
  DEFAULT_DOCK_SLOTS,
  generateAndroidLauncherProject,
} from '../utils/androidLauncherGenerator';
import { buildZipBlob, ZipFileEntry } from '../utils/zipBuilder';
import genericCarRoadImg from '../assets/images/generic_car_highway_1797456057889.jpg';
import genericTruckRoadImg from '../assets/images/generic_truck_highway_1797693976006.jpg';
import genericSuvRoadImg from '../assets/images/generic_suv_highway_1797693977202.jpg';
import fusionCarRoadImg from '../assets/images/ford_fusion_2008_highway_1797364889512.jpg';
import maskCarGenericImg from '../assets/images/mask_car_generic.png';
import maskCarTruckImg from '../assets/images/mask_car_truck.png';
import maskCarSuvImg from '../assets/images/mask_car_suv.png';
import maskCarFusionImg from '../assets/images/mask_car_fusion.png';
import icLauncherPng from '../assets/images/ic_launcher.png';

const tintedCarPreviewCache = new Map<string, string>();

function loadBrowserImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

async function renderTintedCarDataUrl(
  graphic: CarGraphic,
  baseSrc: string,
  maskSrc: string,
  colorHex: string
): Promise<string> {
  const cacheKey = `${graphic}:${colorHex}`;
  const cached = tintedCarPreviewCache.get(cacheKey);
  if (cached) return cached;

  const [baseImg, maskImg] = await Promise.all([
    loadBrowserImage(baseSrc),
    loadBrowserImage(maskSrc),
  ]);

  const w = maskImg.naturalWidth || 448;
  const h = maskImg.naturalHeight || 600;

  const srcCanvas = document.createElement('canvas');
  srcCanvas.width = w;
  srcCanvas.height = h;
  const srcCtx = srcCanvas.getContext('2d');
  if (!srcCtx) return baseSrc;
  srcCtx.drawImage(baseImg, 0, 0, w, h);
  const srcData = srcCtx.getImageData(0, 0, w, h);

  const maskCanvas = document.createElement('canvas');
  maskCanvas.width = w;
  maskCanvas.height = h;
  const maskCtx = maskCanvas.getContext('2d');
  if (!maskCtx) return baseSrc;
  maskCtx.drawImage(maskImg, 0, 0, w, h);
  const maskData = maskCtx.getImageData(0, 0, w, h).data;

  const cleanHex = colorHex.replace('#', '');
  const tr = parseInt(cleanHex.slice(0, 2), 16) / 255;
  const tg = parseInt(cleanHex.slice(2, 4), 16) / 255;
  const tb = parseInt(cleanHex.slice(4, 6), 16) / 255;
  const targetLum = 0.299 * tr + 0.587 * tg + 0.114 * tb;
  const isFusion = graphic === 'fusion';
  const pixels = srcData.data;

  for (let i = 0; i < pixels.length; i += 4) {
    const a = maskData[i];
    if (a === 0) continue;

    const sr = pixels[i] / 255;
    const sg = pixels[i + 1] / 255;
    const sb = pixels[i + 2] / 255;

    const lum = isFusion
      ? Math.max(0.08, Math.min(1.0, (0.18 * sr + 0.30 * sg + 0.52 * sb - 0.10) / 0.78))
      : Math.max(0.10, Math.min(1.0, (0.299 * sr + 0.587 * sg + 0.114 * sb - 0.12) / 0.84));

    const shade = 0.16 + 1.12 * Math.pow(lum, 0.92);
    let nr = tr * shade;
    let ng = tg * shade;
    let nb = tb * shade;

    if (lum > 0.74) {
      const specT = (lum - 0.74) / 0.26;
      const specStrength = (targetLum < 0.22 ? 0.58 : 0.42) * Math.pow(specT, 1.5);
      nr = nr * (1 - specStrength) + 0.94 * specStrength;
      ng = ng * (1 - specStrength) + 0.97 * specStrength;
      nb = nb * (1 - specStrength) + 1.0 * specStrength;
    }

    if (lum < 0.35) {
      const shadowT = ((0.35 - lum) / 0.35) * 0.22;
      nr = nr * (1 - shadowT) + 0.08 * shadowT;
      ng = ng * (1 - shadowT) + 0.22 * shadowT;
      nb = nb * (1 - shadowT) + 0.48 * shadowT;
    }

    const alpha = a / 255;
    pixels[i] = Math.max(0, Math.min(255, Math.round((sr * (1 - alpha) + Math.max(0, Math.min(1, nr)) * alpha) * 255)));
    pixels[i + 1] = Math.max(0, Math.min(255, Math.round((sg * (1 - alpha) + Math.max(0, Math.min(1, ng)) * alpha) * 255)));
    pixels[i + 2] = Math.max(0, Math.min(255, Math.round((sb * (1 - alpha) + Math.max(0, Math.min(1, nb)) * alpha) * 255)));
  }

  srcCtx.putImageData(srcData, 0, 0);
  const dataUrl = srcCanvas.toDataURL('image/jpeg', 0.92);
  tintedCarPreviewCache.set(cacheKey, dataUrl);
  return dataUrl;
}

function rgbToHexStr(r: number, g: number, b: number): string {
  const c = (n: number) =>
    Math.max(0, Math.min(255, Math.round(n)))
      .toString(16)
      .padStart(2, '0');
  return `#${c(r)}${c(g)}${c(b)}`.toUpperCase();
}

async function extractStockPaletteFromImage(
  file: File
): Promise<LauncherPalette> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      try {
        const w = 96;
        const h = 54;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('Canvas unavailable');
        ctx.drawImage(img, 0, 0, w, h);
        const { data } = ctx.getImageData(0, 0, w, h);

        interface Bucket {
          r: number;
          g: number;
          b: number;
          count: number;
          sat: number;
          lum: number;
        }
        const buckets = new Map<string, Bucket>();

        for (let i = 0; i < data.length; i += 4) {
          if (data[i + 3] < 200) continue;
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const key = `${Math.floor(r / 16)}-${Math.floor(g / 16)}-${Math.floor(b / 16)}`;
          const existing = buckets.get(key);
          if (existing) {
            existing.r += r;
            existing.g += g;
            existing.b += b;
            existing.count += 1;
          } else {
            buckets.set(key, { r, g, b, count: 1, sat: 0, lum: 0 });
          }
        }

        const list = Array.from(buckets.values()).map((bk) => {
          const r = bk.r / bk.count;
          const g = bk.g / bk.count;
          const b = bk.b / bk.count;
          const max = Math.max(r, g, b);
          const min = Math.min(r, g, b);
          const sat = max === 0 ? 0 : (max - min) / max;
          const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
          return { r, g, b, count: bk.count, sat, lum };
        });

        const darkBuckets = list
          .filter((c) => c.lum < 0.42)
          .sort((a, b) => b.count - a.count);
        const bgCandidate =
          darkBuckets.slice(0, 4).sort((a, b) => a.lum - b.lum)[0] ||
          [...list].sort((a, b) => a.lum - b.lum)[0];
        const cardCandidate =
          darkBuckets.find((c) => c.lum > (bgCandidate?.lum ?? 0) + 0.05) ||
          list
            .filter((c) => c.lum >= 0.15 && c.lum <= 0.52)
            .sort((a, b) => b.count - a.count)[0];
        const dockCandidate =
          darkBuckets.find((c) => c !== bgCandidate && c !== cardCandidate) ||
          bgCandidate;
        const accentCandidate = [...list]
          .filter((c) => c.sat > 0.35 && c.lum > 0.25 && c.lum < 0.88)
          .sort(
            (a, b) => b.sat * Math.sqrt(b.count) - a.sat * Math.sqrt(a.count)
          )[0];

        resolve(
          derivePaletteFromCoreColors({
            background: bgCandidate
              ? rgbToHexStr(bgCandidate.r, bgCandidate.g, bgCandidate.b)
              : '#27337A',
            dockBg: dockCandidate
              ? rgbToHexStr(dockCandidate.r, dockCandidate.g, dockCandidate.b)
              : '#222C6B',
            cardBg: cardCandidate
              ? rgbToHexStr(cardCandidate.r, cardCandidate.g, cardCandidate.b)
              : '#3D50A6',
            accent: accentCandidate
              ? rgbToHexStr(
                  accentCandidate.r,
                  accentCandidate.g,
                  accentCandidate.b
                )
              : '#38B6FF',
          })
        );
      } catch (err) {
        reject(err);
      } finally {
        URL.revokeObjectURL(url);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Could not read image'));
    };
    img.src = url;
  });
}

interface LauncherStudioProps {
  headUnitIp: string;
  headUnitPort: string;
}

const DEMO_TRACKS = [
  {
    title: 'A Song for D. Incorporated',
    album: 'Acceleration',
    artist: 'Age of Silence',
    durationSec: 298,
    coverFrom: '#0F2A5F',
    coverTo: '#1E40AF',
    monogram: 'AOS',
  },
  {
    title: 'Hyperventilating',
    album: 'Ghost Mile',
    artist: 'Voyager',
    durationSec: 274,
    coverFrom: '#1D4ED8',
    coverTo: '#9333EA',
    monogram: 'VOY',
  },
  {
    title: 'Midnight City',
    album: "Hurry Up, We're Dreaming",
    artist: 'M83',
    durationSec: 243,
    coverFrom: '#312E81',
    coverTo: '#DB2777',
    monogram: 'M83',
  },
  {
    title: 'Nightcall',
    album: 'OutRun',
    artist: 'Kavinsky',
    durationSec: 258,
    coverFrom: '#7F1D1D',
    coverTo: '#EA580C',
    monogram: 'KAV',
  },
];

const DEMO_STATIONS = [
  { freq: '94.9', rds: 'WILD 94.9', callsign: 'WiLD', sub: '94.9 FM', bgFrom: '#EC4899', bgTo: '#7C3AED' },
  { freq: '98.5', rds: 'KUFX FOX', callsign: 'THE FOX', sub: '98.5 CLASSIC ROCK', bgFrom: '#EA580C', bgTo: '#B91C1C' },
  { freq: '102.1', rds: 'KDFC FM', callsign: 'KDFC', sub: 'CLASSICAL 102.1', bgFrom: '#0284C7', bgTo: '#1E3A8A' },
  { freq: '106.1', rds: 'KMEL FM', callsign: 'KMEL', sub: '106.1 HITS', bgFrom: '#10B981', bgTo: '#047857' },
];

function renderDockIcon(iconKey: DockIconKey, className = 'w-6 h-6') {
  const icon =
    MATERIAL_DOCK_ICONS.find((m) => m.key === iconKey) ||
    MATERIAL_DOCK_ICONS[3];
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d={icon.pathData} />
    </svg>
  );
}

const VISUALIZER_BAR_COUNT = 16;

const MediaVisualizerBars = React.memo(function MediaVisualizerBars({
  isPlaying,
  isRadio,
  accentColor,
  burstSeed,
  size = 'card',
}: {
  isPlaying: boolean;
  isRadio: boolean;
  accentColor: string;
  burstSeed: number;
  size?: 'card' | 'player';
}) {
  const [levels, setLevels] = useState<number[]>(() =>
    Array.from({ length: VISUALIZER_BAR_COUNT }, () => 0.14)
  );
  const burstRef = React.useRef<number>(0);

  useEffect(() => {
    if (isPlaying) {
      burstRef.current = 1;
    }
  }, [burstSeed, isPlaying]);

  useEffect(() => {
    let rafId = 0;
    let lastDraw = 0;
    const current = Array.from({ length: VISUALIZER_BAR_COUNT }, () => 0.14);

    const step = (now: number) => {
      if (now - lastDraw >= 34) {
        lastDraw = now;
        const t = now / 1000;
        const speed = isRadio ? 0.85 : 1.15;
        const beat =
          0.5 +
          0.5 * Math.sin(t * (isRadio ? 4.4 : 6.2)) * Math.sin(t * (isRadio ? 2.2 : 3.1));
        burstRef.current *= 0.86;
        let maxDiff = 0;

        for (let i = 0; i < VISUALIZER_BAR_COUNT; i++) {
          let target = 0.14;
          if (isPlaying) {
            const norm = i / (VISUALIZER_BAR_COUNT - 1);
            const arch = 1 - Math.abs(norm - 0.45) * 0.72;
            const waveA = 0.5 + 0.5 * Math.sin(t * (3.8 * speed + i * 0.52) + i * 0.9);
            const waveB = 0.5 + 0.5 * Math.sin(t * (7.1 * speed - i * 0.37) + i * 1.7);
            const waveC = 0.5 + 0.5 * Math.sin(t * (11.3 * speed + i * 0.83) + i * 2.4);
            const energy =
              (waveA * 0.46 + waveB * 0.34 + waveC * 0.2) * (0.62 + beat * 0.52) +
              burstRef.current * 0.28;
            target = Math.max(0.16, Math.min(1, energy * arch * 1.05));
          }
          const smoothing = target > current[i] ? 0.42 : 0.18;
          current[i] += (target - current[i]) * smoothing;
          maxDiff = Math.max(maxDiff, Math.abs(target - current[i]));
        }

        setLevels(current.slice());
        if (!isPlaying && maxDiff < 0.006) {
          return;
        }
      }
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [isPlaying, isRadio]);

  const isPlayer = size === 'player';

  return (
    <div
      aria-hidden="true"
      className={
        isPlayer
          ? 'relative z-10 w-full h-full px-2 sm:px-3 py-1 flex items-end justify-center gap-1.5 sm:gap-2 pointer-events-none'
          : 'relative z-10 h-7 sm:h-9 px-2 my-0.5 flex items-end justify-center gap-1 sm:gap-1.5 pointer-events-none'
      }
    >
      {levels.map((lvl, idx) => (
        <div
          key={idx}
          style={{
            height: `${Math.round(lvl * 100)}%`,
            background: `linear-gradient(to top, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.92) 68%, ${accentColor} 100%)`,
            opacity: isPlaying ? 0.94 : 0.45,
          }}
          className={
            isPlayer
              ? 'flex-1 max-w-[16px] rounded-full transition-opacity duration-300'
              : 'flex-1 max-w-[10px] rounded-full transition-opacity duration-300'
          }
        />
      ))}
    </div>
  );
});

export default function LauncherStudio({
  headUnitIp,
  headUnitPort,
}: LauncherStudioProps) {
  const [launcherCfg, setLauncherCfg] = useState<LauncherProjectConfig>({
    appName: 'ZA001 Car Launcher',
    packageId: 'com.za001.carlauncher',
    resolutionWidth: 1280,
    resolutionHeight: 720,
    themeId: 'stock-photo-indigo',
    palette: DEFAULT_STOCK_PALETTE,
    leftCardMode: 'speedometer-road',
    carGraphic: 'generic',
    carColor: 'default',
    homeLayout: 'classic',
    middleCardMode: 'bt-status',
    speedUnit: 'KMH',
    comapsPackage: 'app.comaps.google',
    radioPackage: 'com.navimods.radio',
    enableAlbumArtLookup: true,
    includeHcnReceptionPermission: true,
    dockSlots: DEFAULT_DOCK_SLOTS,
  });

  // Live interactive simulator state
  const [simMediaSource, setSimMediaSource] = useState<'bluetooth' | 'navradio'>('bluetooth');
  const [simPlaying, setSimPlaying] = useState<boolean>(true);
  const [simTrackIdx, setSimTrackIdx] = useState<number>(0);
  const [simStationIdx, setSimStationIdx] = useState<number>(1);
  const [simDrawerOpen, setSimDrawerOpen] = useState<boolean>(false);
  const [simBtMusicOpen, setSimBtMusicOpen] = useState<boolean>(false);
  const [simTrackElapsedSec, setSimTrackElapsedSec] = useState<number>(153);
  const [simPinTarget, setSimPinTarget] = useState<{
    presetId: string;
    label: string;
    packageName: string;
    iconKey: DockIconKey;
    actionType: 'app' | 'comaps' | 'drawer' | 'launcher-settings' | 'phone' | 'bt-music';
  } | null>(null);
  const [simBtAppOpen, setSimBtAppOpen] = useState<boolean>(false);
  const [simPhoneOpen, setSimPhoneOpen] = useState<boolean>(false);
  const [simPhoneTab, setSimPhoneTab] = useState<'dialer' | 'favorites' | 'contacts' | 'recents'>('dialer');
  const [simDialedNumber, setSimDialedNumber] = useState<string>('');
  const [simContactSearch, setSimContactSearch] = useState<string>('');
  const [simShowAddFav, setSimShowAddFav] = useState<boolean>(false);
  const [simNewFavName, setSimNewFavName] = useState<string>('');
  const [simNewFavNumber, setSimNewFavNumber] = useState<string>('');
  const [simContacts, setSimContacts] = useState<
    { id: string; name: string; number: string; favorite: boolean }[]
  >([
    { id: 'c1', name: 'Home', number: '5552348890', favorite: true },
    { id: 'c2', name: 'Sarah Miller', number: '5558912240', favorite: true },
    { id: 'c3', name: 'Alex Carter', number: '5554107723', favorite: true },
    { id: 'c4', name: 'Work Office', number: '5556201190', favorite: false },
    { id: 'c5', name: 'Roadside Assist', number: '8005550199', favorite: false },
    { id: 'c6', name: 'Jordan Lee', number: '5553394418', favorite: false },
  ]);
  const [simRecents, setSimRecents] = useState<
    { id: string; name: string; number: string; type: 'outgoing' | 'incoming' | 'missed'; timeLabel: string }[]
  >([
    { id: 'r1', name: 'Sarah Miller', number: '5558912240', type: 'outgoing', timeLabel: '12m ago' },
    { id: 'r2', name: 'Home', number: '5552348890', type: 'incoming', timeLabel: 'Today 9:40 AM' },
    { id: 'r3', name: 'Work Office', number: '5556201190', type: 'missed', timeLabel: 'Yesterday' },
  ]);
  const [simActiveCall, setSimActiveCall] = useState<{
    name: string;
    number: string;
    seconds: number;
  } | null>(null);
  const [simSettingsOpen, setSimSettingsOpen] = useState<boolean>(false);
  const [simIconPickerSlot, setSimIconPickerSlot] = useState<number | null>(null);
  const [studioIconPickerSlot, setStudioIconPickerSlot] = useState<number | null>(null);
  const [simUpdateStatus, setSimUpdateStatus] = useState<'idle' | 'checking' | 'available' | 'downloading' | 'ready'>('idle');
  const [simBtConnectedDevice, setSimBtConnectedDevice] = useState<string | null>('My Phone');
  const [simSpeed, setSimSpeed] = useState<number>(0);
  const [simHomePage, setSimHomePage] = useState<0 | 1>(0);
  const [simSwipeStartX, setSimSwipeStartX] = useState<number | null>(null);
  const [simWeatherUseF, setSimWeatherUseF] = useState<boolean>(true);
  const [simWeatherUpdatedLabel, setSimWeatherUpdatedLabel] = useState<string>('Updated just now');
  const [simWeatherRefreshing, setSimWeatherRefreshing] = useState<boolean>(false);
  const [simWeatherIdx, setSimWeatherIdx] = useState<number>(0);
  const [simWidgetTop, setSimWidgetTop] = useState<'empty' | 'trip' | 'compass' | 'navradio' | 'spotify' | 'calendar' | 'obd'>('empty');
  const [simWidgetBottom, setSimWidgetBottom] = useState<'empty' | 'trip' | 'compass' | 'navradio' | 'spotify' | 'calendar' | 'obd'>('empty');
  const [simWidgetPickerSlot, setSimWidgetPickerSlot] = useState<'top' | 'bottom' | null>(null);
  const [simTripDistanceKm, setSimTripDistanceKm] = useState<number>(18.4);
  const [simTripSeconds, setSimTripSeconds] = useState<number>(1465);
  const [simTripMaxKmh, setSimTripMaxKmh] = useState<number>(88);
  const [simHeadingDeg, setSimHeadingDeg] = useState<number>(42);
  const [simElevationM, setSimElevationM] = useState<number>(182);
  const [showColorsXmlInput, setShowColorsXmlInput] = useState<boolean>(false);
  const [colorsXmlPaste, setColorsXmlPaste] = useState<string>('');
  const [colorMatchStatus, setColorMatchStatus] = useState<string | null>(null);
  const [selectedFilePath, setSelectedFilePath] = useState<string>(
    'app/src/main/res/layout/activity_main.xml'
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const projectFiles = useMemo(
    () => generateAndroidLauncherProject(launcherCfg),
    [launcherCfg]
  );

  const selectedFile = useMemo(
    () =>
      projectFiles.find((f) => f.path === selectedFilePath) || projectFiles[0],
    [projectFiles, selectedFilePath]
  );

  const palette = launcherCfg.palette;
  const activeCarGraphic: CarGraphic = launcherCfg.carGraphic || 'generic';
  const activeCarColorPreset =
    CAR_COLOR_PRESETS.find((c) => c.id === (launcherCfg.carColor || 'default')) ||
    CAR_COLOR_PRESETS[0];
  const baseCarImgSrc =
    activeCarGraphic === 'fusion'
      ? fusionCarRoadImg
      : activeCarGraphic === 'truck'
      ? genericTruckRoadImg
      : activeCarGraphic === 'suv'
      ? genericSuvRoadImg
      : genericCarRoadImg;
  const maskCarImgSrc =
    activeCarGraphic === 'fusion'
      ? maskCarFusionImg
      : activeCarGraphic === 'truck'
      ? maskCarTruckImg
      : activeCarGraphic === 'suv'
      ? maskCarSuvImg
      : maskCarGenericImg;
  const [tintedCarImgSrc, setTintedCarImgSrc] = useState<string | null>(null);

  useEffect(() => {
    if (activeCarColorPreset.id === 'default') {
      setTintedCarImgSrc(null);
      return;
    }
    let cancelled = false;
    renderTintedCarDataUrl(
      activeCarGraphic,
      baseCarImgSrc,
      maskCarImgSrc,
      activeCarColorPreset.hex
    )
      .then((url) => {
        if (!cancelled) setTintedCarImgSrc(url);
      })
      .catch(() => {
        if (!cancelled) setTintedCarImgSrc(null);
      });
    return () => {
      cancelled = true;
    };
  }, [activeCarGraphic, activeCarColorPreset.id, activeCarColorPreset.hex, baseCarImgSrc, maskCarImgSrc]);
  const currentTrack = DEMO_TRACKS[simTrackIdx];
  const currentStation = DEMO_STATIONS[simStationIdx];
  const freeformCmd = `adb -s ${headUnitIp}:${headUnitPort} shell settings put global enable_freeform_support 1`;

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1800);
  };

  const handleDownloadProjectZip = async () => {
    const entries: ZipFileEntry[] = [...projectFiles];
    const carArtworks = [
      {
        src: genericCarRoadImg,
        path: 'app/src/main/res/drawable-nodpi/bg_car_generic_road.jpg',
      },
      {
        src: genericTruckRoadImg,
        path: 'app/src/main/res/drawable-nodpi/bg_car_truck_road.jpg',
      },
      {
        src: genericSuvRoadImg,
        path: 'app/src/main/res/drawable-nodpi/bg_car_suv_road.jpg',
      },
      {
        src: fusionCarRoadImg,
        path: 'app/src/main/res/drawable-nodpi/bg_car_fusion_road.jpg',
      },
      {
        src: maskCarGenericImg,
        path: 'app/src/main/res/drawable-nodpi/mask_car_generic_road.png',
      },
      {
        src: maskCarTruckImg,
        path: 'app/src/main/res/drawable-nodpi/mask_car_truck_road.png',
      },
      {
        src: maskCarSuvImg,
        path: 'app/src/main/res/drawable-nodpi/mask_car_suv_road.png',
      },
      {
        src: maskCarFusionImg,
        path: 'app/src/main/res/drawable-nodpi/mask_car_fusion_road.png',
      },
    ];
    for (const art of carArtworks) {
      try {
        const resp = await fetch(art.src);
        if (resp.ok) {
          const buffer = await resp.arrayBuffer();
          entries.push({
            path: art.path,
            content: new Uint8Array(buffer),
          });
        }
      } catch {
        // Fall back to gradient drawable if image fetch fails
      }
    }
    try {
      const iconResp = await fetch(icLauncherPng);
      if (iconResp.ok) {
        const buffer = await iconResp.arrayBuffer();
        entries.push({
          path: 'app/src/main/res/mipmap-xxxhdpi/ic_launcher.png',
          content: new Uint8Array(buffer),
        });
      }
    } catch {
      // Skip if icon fetch fails
    }
    try {
      const ksResp = await fetch('/assets/za001-launcher.p12');
      if (ksResp.ok) {
        const buffer = await ksResp.arrayBuffer();
        entries.push({
          path: 'app/za001-launcher.p12',
          content: new Uint8Array(buffer),
        });
      }
    } catch {
      // Skip if keystore fetch fails
    }
    const zipBlob = buildZipBlob(entries);
    const url = URL.createObjectURL(zipBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ZA001_1280x720_Car_Launcher.zip`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleSelectThemePreset = (presetId: string) => {
    const preset = STOCK_THEME_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setLauncherCfg((prev) => ({
      ...prev,
      themeId: preset.id,
      palette: preset.palette,
    }));
    setColorMatchStatus(`Applied ${preset.name}`);
  };

  const handleCustomColorChange = (
    field: 'background' | 'dockBg' | 'cardBg' | 'surfaceAlt' | 'accent',
    value: string
  ) => {
    setLauncherCfg((prev) => {
      const nextCore = {
        background: prev.palette.background,
        dockBg: prev.palette.dockBg,
        cardBg: prev.palette.cardBg,
        surfaceAlt: prev.palette.surfaceAlt,
        accent: prev.palette.accent,
        [field]: value,
      };
      return {
        ...prev,
        themeId: 'custom-stock',
        palette: derivePaletteFromCoreColors(nextCore),
      };
    });
  };

  const handleStockScreenshotUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const extracted = await extractStockPaletteFromImage(file);
      setLauncherCfg((prev) => ({
        ...prev,
        themeId: 'custom-stock',
        palette: extracted,
      }));
      setColorMatchStatus(
        `Matched colors from ${file.name} (BG ${extracted.background} · Accent ${extracted.accent})`
      );
    } catch {
      setColorMatchStatus('Could not read colors from that image file.');
    } finally {
      e.target.value = '';
    }
  };

  const handleApplyColorsXml = () => {
    const parsed = parseAndroidColorsXml(colorsXmlPaste);
    if (!parsed) {
      setColorMatchStatus(
        'No valid <color name="..."> entries found in pasted XML.'
      );
      return;
    }
    setLauncherCfg((prev) => ({
      ...prev,
      themeId: 'custom-stock',
      palette: parsed,
    }));
    setColorMatchStatus(
      `Imported stock colors.xml (BG ${parsed.background} · Accent ${parsed.accent})`
    );
    setShowColorsXmlInput(false);
  };

  const handleDockPresetChange = (slotIdx: number, presetId: string) => {
    const preset = DOCK_APP_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setLauncherCfg((prev) => ({
      ...prev,
      dockSlots: prev.dockSlots.map((slot) =>
        slot.slotIndex === slotIdx
          ? {
              ...slot,
              presetId: preset.id,
              label: preset.label,
              packageName:
                preset.id === 'comaps' ? prev.comapsPackage : preset.packageName,
              iconKey: preset.iconKey,
              actionType: preset.actionType,
            }
          : slot
      ),
    }));
  };

  const handleDockCustomPackageChange = (
    slotIdx: number,
    packageName: string
  ) => {
    setLauncherCfg((prev) => ({
      ...prev,
      dockSlots: prev.dockSlots.map((slot) =>
        slot.slotIndex === slotIdx
          ? {
              ...slot,
              presetId: 'custom',
              packageName,
              label: packageName || 'Custom App',
              actionType: 'app',
            }
          : slot
      ),
    }));
  };

  const handleDockIconChange = (slotIdx: number, iconKey: DockIconKey) => {
    setLauncherCfg((prev) => ({
      ...prev,
      dockSlots: prev.dockSlots.map((slot) =>
        slot.slotIndex === slotIdx ? { ...slot, iconKey } : slot
      ),
    }));
  };

  const openSimBtMusicPlayer = () => {
    setSimDrawerOpen(false);
    setSimPinTarget(null);
    setSimSettingsOpen(false);
    setSimPhoneOpen(false);
    setSimBtAppOpen(false);
    setSimMediaSource('bluetooth');
    setSimBtMusicOpen(true);
  };

  const formatSimTrackClock = (sec: number): string => {
    const safe = Math.max(0, Math.floor(sec));
    const mins = Math.floor(safe / 60);
    const rem = safe % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  const handleDockPreviewClick = (slotIndex: number) => {
    const slot = launcherCfg.dockSlots[slotIndex];
    if (!slot) return;
    if (slot.actionType === 'drawer') {
      setSimBtMusicOpen(false);
      setSimDrawerOpen((o) => !o);
      setSimPinTarget(null);
      return;
    }
    if (
      slot.actionType === 'launcher-settings' ||
      slot.packageName === '__LAUNCHER_SETTINGS__'
    ) {
      setSimDrawerOpen(false);
      setSimPhoneOpen(false);
      setSimBtMusicOpen(false);
      setSimSettingsOpen(true);
      return;
    }
    if (slot.actionType === 'phone' || slot.packageName === '__PHONE_DIALER__') {
      setSimDrawerOpen(false);
      setSimSettingsOpen(false);
      setSimBtAppOpen(false);
      setSimBtMusicOpen(false);
      setSimPhoneOpen(true);
      return;
    }
    if (slot.actionType === 'bt-music' || slot.packageName === '__BT_MUSIC__') {
      openSimBtMusicPlayer();
      return;
    }
    if (slot.actionType === 'comaps') {
      setSimBtMusicOpen(false);
      setLauncherCfg((prev) => ({
        ...prev,
        leftCardMode:
          prev.leftCardMode === 'speedometer-road'
            ? 'comaps-map'
            : 'speedometer-road',
      }));
      return;
    }
    if (slot.iconKey === 'radio') {
      setSimBtMusicOpen(false);
      setSimMediaSource('navradio');
      setSimPlaying(true);
      setSimStationIdx((i) => (i + 1) % DEMO_STATIONS.length);
      return;
    }
    if (slot.iconKey === 'bluetooth' || slot.iconKey === 'music') {
      setSimMediaSource('bluetooth');
      setSimPlaying(true);
      setSimTrackIdx((i) => (i + 1) % DEMO_TRACKS.length);
      setSimTrackElapsedSec(0);
      return;
    }
  };

  useEffect(() => {
    if (!simPlaying || simMediaSource !== 'bluetooth') return;
    const dur = DEMO_TRACKS[simTrackIdx]?.durationSec ?? 240;
    const timer = window.setInterval(() => {
      setSimTrackElapsedSec((prev) => {
        if (prev + 1 >= dur) {
          setSimTrackIdx((i) => (i + 1) % DEMO_TRACKS.length);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [simPlaying, simMediaSource, simTrackIdx]);

  useEffect(() => {
    if (!simActiveCall) return;
    const timer = window.setInterval(() => {
      setSimActiveCall((prev) => (prev ? { ...prev, seconds: prev.seconds + 1 } : null));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [simActiveCall !== null]);

  useEffect(() => {
    if (simSpeed <= 0) return;
    const speedKmh =
      launcherCfg.speedUnit === 'MPH' ? simSpeed * 1.60934 : simSpeed;
    const timer = window.setInterval(() => {
      setSimTripDistanceKm((d) => d + speedKmh / 3600);
      setSimTripSeconds((s) => s + 1);
      setSimTripMaxKmh((m) => Math.max(m, speedKmh));
      setSimHeadingDeg((h) => (h + 2) % 360);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [simSpeed, launcherCfg.speedUnit]);

  const formatSimPhone = (raw: string): string => {
    const digits = raw.replace(/\D/g, '');
    if (digits.length === 10) {
      return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
    }
    if (digits.length === 11 && digits.startsWith('1')) {
      return `+1 (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7)}`;
    }
    if (digits.length === 7) {
      return `${digits.slice(0, 3)}-${digits.slice(3)}`;
    }
    return raw;
  };

  const getInitials = (name: string): string => {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return '#';
    if (parts.length === 1) return parts[0][0].toUpperCase();
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  };

  const handleSimPlaceCall = (rawNum: string, explicitName?: string) => {
    const clean = rawNum.replace(/[^0-9+*#]/g, '');
    if (!clean) return;
    const digits = clean.replace(/\D/g, '');
    const matched = simContacts.find(
      (c) => c.number.replace(/\D/g, '') === digits
    );
    const label = explicitName || matched?.name || formatSimPhone(clean);
    setSimActiveCall({ name: label, number: clean, seconds: 0 });
    setSimRecents((prev) => [
      {
        id: `r_${Date.now()}`,
        name: explicitName || matched?.name || '',
        number: clean,
        type: 'outgoing',
        timeLabel: 'Just now',
      },
      ...prev.slice(0, 29),
    ]);
  };

  const handleSimToggleFavorite = (name: string, number: string) => {
    const digits = number.replace(/\D/g, '');
    setSimContacts((prev) => {
      const idx = prev.findIndex((c) => c.number.replace(/\D/g, '') === digits);
      if (idx >= 0) {
        return prev.map((c, i) => (i === idx ? { ...c, favorite: !c.favorite } : c));
      }
      return [
        {
          id: `c_${Date.now()}`,
          name: name.trim() || formatSimPhone(number),
          number: number.replace(/[^0-9+*#]/g, ''),
          favorite: true,
        },
        ...prev,
      ];
    });
  };

  const handleSimSaveNewFavorite = () => {
    const clean = simNewFavNumber.replace(/[^0-9+*#]/g, '');
    if (!clean) return;
    const name = simNewFavName.trim() || formatSimPhone(clean);
    const digits = clean.replace(/\D/g, '');
    setSimContacts((prev) => {
      const idx = prev.findIndex((c) => c.number.replace(/\D/g, '') === digits);
      if (idx >= 0) {
        return prev.map((c, i) =>
          i === idx ? { ...c, name, number: clean, favorite: true } : c
        );
      }
      return [{ id: `c_${Date.now()}`, name, number: clean, favorite: true }, ...prev];
    });
    setSimNewFavName('');
    setSimNewFavNumber('');
    setSimShowAddFav(false);
  };

  const simDialMatch = useMemo(() => {
    const digits = simDialedNumber.replace(/\D/g, '');
    if (digits.length < 3) return null;
    return (
      simContacts.find((c) => c.number.replace(/\D/g, '') === digits) ||
      simContacts.find((c) => c.number.replace(/\D/g, '').includes(digits)) ||
      null
    );
  }, [simContacts, simDialedNumber]);

  const simFilteredContacts = useMemo(() => {
    const q = simContactSearch.trim().toLowerCase();
    const qDigits = q.replace(/\D/g, '');
    return [...simContacts]
      .filter((c) => {
        if (!q) return true;
        return (
          c.name.toLowerCase().includes(q) ||
          (qDigits.length > 0 && c.number.replace(/\D/g, '').includes(qDigits))
        );
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [simContacts, simContactSearch]);

  const simFavoriteContacts = useMemo(
    () => simContacts.filter((c) => c.favorite),
    [simContacts]
  );

  return (
    <div className="space-y-6">
      {/* Studio Header & Primary Download Action */}
      <div className="border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono">
            <span>1280×720 Stock Photo Layout</span>
            <span aria-hidden="true">·</span>
            <span>7 Customizable Bottom Dock Icons</span>
            <span aria-hidden="true">·</span>
            <span>Built-In Phone &amp; CoMaps PiP</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white font-display">
            Stock-Style 1280×720 UIS8581A Car Launcher Builder
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300 max-w-2xl">
            Cobalt-violet frosted glass cards, 2-page swipeable home screen (Primary Cockpit + Live GPS Weather &amp; Android Widget slots), clock + Bluetooth phone card with built-in Dialer &amp; Phonebook, media card with top BT Music &amp; Radio buttons, 7 customizable bottom dock icons, and Launcher Options inside the App Drawer.
          </p>
        </div>

        <button
          type="button"
          onClick={handleDownloadProjectZip}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Download Android Project (.zip)</span>
        </button>
      </div>

      {/* Live Interactive 1280x720 (16:9) Head Unit Screen Preview */}
      <div className="border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white font-display">
              Interactive 1280×720 Head Unit Preview (2-Page Swipeable Home)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Swipe horizontally or tap the page dots below the cards to jump between Dashboard (Page 1) and Live GPS Weather &amp; Android Widgets (Page 2).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-950 rounded-lg border border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => {
                  setLauncherCfg((prev) => ({
                    ...prev,
                    leftCardMode: 'speedometer-road',
                  }));
                }}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  launcherCfg.leftCardMode === 'speedometer-road'
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-sky-400'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Stock Car + Speed
              </button>
              <button
                type="button"
                onClick={() => {
                  setLauncherCfg((prev) => ({
                    ...prev,
                    leftCardMode: 'comaps-map',
                  }));
                }}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  launcherCfg.leftCardMode === 'comaps-map'
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-sky-400'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                CoMaps PiP Map
              </button>
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-950 rounded-lg border border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setSimMediaSource('bluetooth')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  simMediaSource === 'bluetooth'
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-sky-400'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                BT Music
              </button>
              <button
                type="button"
                onClick={() => setSimMediaSource('navradio')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  simMediaSource === 'navradio'
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-sky-400'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                NavRadio+
              </button>
            </div>
          </div>
        </div>

        {/* Simulated 16:9 (1280x720) Stock Cobalt-Violet Automotive Display Frame */}
        <div
          style={{
            background: `radial-gradient(circle at 20% 20%, ${palette.bgGradientStart} 0%, ${palette.background} 48%, ${palette.bgGradientEnd} 100%)`,
            borderColor: `${palette.border}66`,
            color: palette.textPrimary,
          }}
          className="w-full aspect-video rounded-xl overflow-hidden border relative select-none flex flex-col shadow-inner"
        >
          {/* Subtle Ambient Glow Layer matching the stock head unit wallpaper */}
          <div
            className="pointer-events-none absolute inset-0 opacity-45"
            style={{
              background: `radial-gradient(circle at 75% 22%, ${palette.surfaceAlt}, transparent 45%), radial-gradient(circle at 22% 85%, ${palette.accent}, transparent 40%)`,
            }}
          />

          {/* Top Android System Bar (matches photo: Back, Home, Recents | BT, GPS, Wi-Fi, Time) */}
          <div className="relative z-10 h-8 sm:h-9 px-4 sm:px-5 flex items-center justify-between text-white/90 text-xs shrink-0">
            <div className="flex items-center gap-4 sm:gap-6">
              <button
                type="button"
                aria-label="Back"
                onClick={() => {
                  setSimIconPickerSlot(null);
                  setSimSettingsOpen(false);
                  setSimDrawerOpen(false);
                  setSimBtAppOpen(false);
                  setSimPhoneOpen(false);
                  setSimWidgetPickerSlot(null);
                  setSimHomePage(0);
                }}
                className="opacity-85 hover:opacity-100 cursor-pointer"
              >
                <Undo2 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                aria-label="Home"
                onClick={() => {
                  setSimIconPickerSlot(null);
                  setSimSettingsOpen(false);
                  setSimDrawerOpen(false);
                  setSimBtAppOpen(false);
                  setSimPhoneOpen(false);
                  setSimWidgetPickerSlot(null);
                  setSimHomePage(0);
                }}
                className="opacity-85 hover:opacity-100 cursor-pointer"
              >
                <Home className="w-3.5 h-3.5" />
              </button>
              <Layers className="w-3.5 h-3.5 opacity-85" />
            </div>
            <div className="flex items-center gap-2.5 sm:gap-3 font-medium text-[11px] sm:text-xs">
              <Bluetooth className="w-3.5 h-3.5" />
              <MapPin className="w-3.5 h-3.5" />
              <Wifi className="w-3.5 h-3.5" />
              <span className="tabular-nums tracking-tight">1:13 PM</span>
            </div>
          </div>

          {/* TWO-PAGE SWIPEABLE HOME WORKSPACE */}
          <div
            onPointerDown={(e) => setSimSwipeStartX(e.clientX)}
            onPointerUp={(e) => {
              if (simSwipeStartX !== null) {
                const dx = e.clientX - simSwipeStartX;
                if (dx < -55 && simHomePage === 0) setSimHomePage(1);
                if (dx > 55 && simHomePage === 1) setSimHomePage(0);
              }
              setSimSwipeStartX(null);
            }}
            onPointerCancel={() => setSimSwipeStartX(null)}
            className="relative z-10 flex-1 overflow-hidden min-h-0 min-w-0"
          >
            <div
              style={{
                transform: `translateX(${simHomePage === 0 ? '0%' : '-50%'})`,
                transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="w-[200%] h-full flex"
            >
          {/* PAGE 1: Primary 3-Column Frosted Card Area */}
          <div className="w-1/2 h-full flex gap-3 sm:gap-4 px-4 sm:px-5 pb-1 min-h-0 min-w-0 shrink-0">
            {/* SPEED / CAR / MAP HERO COLUMN (Left in Classic · Middle in Center Speed) */}
            <div
              className={`w-[35%] flex flex-col gap-2.5 sm:gap-3 min-h-0 shrink-0 ${
                launcherCfg.homeLayout === 'center-speed' ? 'order-2' : 'order-1'
              }`}
            >
            <div
              onClick={() => setSimSpeed((s) => (s === 0 ? 64 : s === 64 ? 105 : 0))}
              style={{
                background:
                  launcherCfg.leftCardMode === 'speedometer-road'
                    ? `linear-gradient(155deg, ${palette.surfaceAlt} 0%, ${palette.bgGradientEnd} 45%, ${palette.accent} 100%)`
                    : palette.cardBg,
                borderColor: `${palette.border}55`,
              }}
              className="flex-1 rounded-2xl border overflow-hidden relative flex flex-col justify-between min-h-0 cursor-pointer"
            >
              {launcherCfg.leftCardMode === 'speedometer-road' ? (
                <>
                  {/* Highway Vehicle Artwork (Car, Truck, SUV, or Fusion) */}
                  <img
                    src={tintedCarImgSrc || baseCarImgSrc}
                    alt={
                      launcherCfg.carGraphic === 'fusion'
                        ? 'Fusion on neon blue highway'
                        : launcherCfg.carGraphic === 'truck'
                        ? 'Generic pickup truck on neon blue highway'
                        : launcherCfg.carGraphic === 'suv'
                        ? 'Generic SUV on neon blue highway'
                        : 'Generic car on neon blue highway'
                    }
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover object-bottom"
                  />
                  {/* Top Speedometer Readout sitting cleanly in the upper gradient sky */}
                  <div className="relative z-10 pt-5 sm:pt-7 flex flex-col items-center">
                    <span className="text-4xl sm:text-5xl font-semibold tabular-nums leading-none text-white drop-shadow-[0_2px_10px_rgba(12,20,60,0.45)]">
                      {launcherCfg.speedUnit === 'KMH'
                        ? simSpeed
                        : Math.round(simSpeed * 0.621)}
                    </span>
                    <span className="text-xs sm:text-sm text-white/90 mt-1 drop-shadow">
                      {launcherCfg.speedUnit === 'KMH' ? 'km/h' : 'mph'}
                    </span>
                  </div>
                </>
              ) : (
                <>
                  {/* Live CoMaps / OpenStreetMap PiP Card View */}
                  <svg
                    viewBox="0 0 320 340"
                    preserveAspectRatio="xMidYMid slice"
                    className="absolute inset-0 w-full h-full"
                    aria-hidden="true"
                  >
                    <rect width="320" height="340" fill="#172456" />
                    <path d="M0 240 Q90 220 130 270 L160 340 L0 340 Z" fill="#1E3A7A" />
                    <g stroke="#2F468F" strokeWidth="4" fill="none">
                      <path d="M0 90 L320 120" />
                      <path d="M0 200 L320 185" />
                      <path d="M85 0 L110 340" />
                      <path d="M235 0 L215 340" />
                    </g>
                    <path
                      d="M160 340 C165 250 175 180 190 90 L210 0"
                      stroke={palette.accent}
                      strokeWidth="7"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <g transform="translate(168,215) rotate(8)">
                      <circle r="18" fill={palette.accent} fillOpacity="0.26" />
                      <polygon points="0,-13 10,11 0,6 -10,11" fill="#FFFFFF" />
                    </g>
                  </svg>
                  <div className="relative z-10 p-3 flex items-start justify-between">
                    <div className="bg-black/45 backdrop-blur-sm border border-white/20 rounded-xl px-2.5 py-1 flex items-baseline gap-1">
                      <span className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-white">
                        {launcherCfg.speedUnit === 'KMH'
                          ? simSpeed
                          : Math.round(simSpeed * 0.621)}
                      </span>
                      <span className="text-[10px] text-white/80">
                        {launcherCfg.speedUnit === 'KMH' ? 'km/h' : 'mph'}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setLauncherCfg((prev) => ({
                          ...prev,
                          leftCardMode: 'speedometer-road',
                        }));
                      }}
                      title="Minimize CoMaps to background and return to Car & Speed"
                      className="inline-flex items-center gap-1.5 bg-slate-950/75 hover:bg-slate-950/90 backdrop-blur-sm border border-white/30 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-white transition-colors cursor-pointer"
                    >
                      <Car className="w-3.5 h-3.5 shrink-0" />
                      <span>Car &amp; Speed</span>
                    </button>
                  </div>
                  <div className="relative z-10 p-3">
                    <div className="bg-black/45 backdrop-blur-sm border border-white/20 rounded-xl px-3 py-1.5 text-[11px]">
                      <div className="font-semibold text-white">0.8 km · Market St</div>
                      <div className="text-[10px] text-white/75 font-mono">
                        OpenStreetMap Offline
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
            </div>

            {/* CLOCK + BT CONNECTED COLUMN (Middle in Classic · Left in Center Speed) */}
            <div
              className={`flex-1 flex flex-col gap-2.5 sm:gap-3 min-h-0 min-w-0 ${
                launcherCfg.homeLayout === 'center-speed' ? 'order-1' : 'order-2'
              }`}
            >
              <div className="flex-[72] flex flex-col gap-2.5 sm:gap-3 min-h-0 min-w-0">
                  {/* Clock & Date Frosted Glass Card */}
                  <div
                    style={{
                      backgroundColor: `${palette.cardBg}58`,
                      borderColor: `${palette.border}44`,
                    }}
                    className="flex-[52] rounded-2xl border backdrop-blur-md px-3 py-2 sm:py-2.5 flex flex-col items-center justify-center gap-1.5 min-h-0"
                  >
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-[42px] sm:text-[52px] font-bold tabular-nums tracking-tight text-white leading-none">
                        01:13
                      </span>
                      <span className="text-[20px] sm:text-[24px] font-semibold text-white/90 leading-none">
                        PM
                      </span>
                    </div>
                    <div className="flex flex-col items-center justify-center text-center gap-0.5">
                      <span className="tabular-nums text-[19px] sm:text-[23px] font-semibold text-white leading-tight">
                        15 December 2026
                      </span>
                      <span className="text-[17px] sm:text-[21px] font-medium text-white/85 leading-tight">
                        Tuesday
                      </span>
                    </div>
                  </div>

                  {/* BT Connected Frosted Glass Button (Opens Built-In Phone Dialer & Phonebook) */}
                  <button
                    type="button"
                    onClick={() => {
                      setSimDrawerOpen(false);
                      setSimSettingsOpen(false);
                      setSimBtAppOpen(false);
                      setSimPhoneOpen(true);
                    }}
                    style={{
                      backgroundColor: `${palette.cardBg}58`,
                      borderColor: `${palette.border}44`,
                    }}
                    className="flex-[48] rounded-2xl border backdrop-blur-md p-3 flex flex-col items-center justify-center gap-1.5 min-h-0 cursor-pointer hover:brightness-110 transition-all"
                  >
                    <div className="flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12">
                      {simBtConnectedDevice ? (
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="w-10 h-10 sm:w-12 sm:h-12 text-white"
                          aria-hidden="true"
                        >
                          <path d="M17.71,7.71L12,2h-1v7.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L11,14.41V22h1l5.71,-5.71L13.41,12L17.71,7.71zM13,5.83l1.88,1.88L13,9.59V5.83zM14.88,16.29L13,18.17v-3.76L14.88,16.29z" />
                        </svg>
                      ) : (
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="w-10 h-10 sm:w-12 sm:h-12 text-white/75"
                          aria-hidden="true"
                        >
                          <path d="M13,5.83l1.88,1.88l-1.6,1.6l1.41,1.41l3.02,-3.02L12,2h-1v5.03l2,2V5.83zM5.41,4L4,5.41L10.59,12L5,17.59L6.41,19L11,14.41V22h1l4.29,-4.29l2.3,2.29L20,18.59L5.41,4zM13,18.17v-3.76l1.88,1.88L13,18.17z" />
                        </svg>
                      )}
                    </div>
                    <div className="text-lg sm:text-2xl font-bold text-white leading-tight text-center line-clamp-2 max-w-full px-1">
                      {simBtConnectedDevice ?? 'BT Disconnected'}
                    </div>
                    <div
                      style={{ color: palette.textSecondary }}
                      className="text-xs sm:text-sm font-medium leading-tight text-center truncate max-w-full"
                    >
                      {simBtConnectedDevice ? 'BT Connected' : 'Tap for Bluetooth'}
                    </div>
                  </button>
              </div>
              <div className="flex-[28] min-h-0" />
            </div>

            {/* RIGHT MEDIA COLUMN (Always Same Spot on the Right in Both Layouts) */}
            <div className="flex-1 flex flex-col gap-2.5 sm:gap-3 min-h-0 min-w-0 order-3">
                {/* RIGHT HERO CARD: Shared Dynamic Audio Card with Top BT Music & Radio Buttons */}
                <div
                  style={{
                    background:
                      simMediaSource === 'navradio'
                        ? `linear-gradient(145deg, ${palette.surfaceAlt}D4 0%, ${palette.accent}B8 100%)`
                        : `linear-gradient(145deg, ${palette.accentSoft}B8 0%, ${palette.surfaceAlt}C8 100%)`,
                    borderColor: `${palette.border}55`,
                  }}
                  className="flex-[72] rounded-2xl border backdrop-blur-md p-3.5 sm:p-4 relative overflow-hidden flex flex-col justify-between min-h-0 min-w-0 transition-all select-none"
                >
                  {/* Translucent top-right watermark switches dynamically between Music & Radio */}
                  <div className="pointer-events-none absolute -top-5 -right-5 w-24 h-24 rounded-full bg-white/10 flex items-center justify-center">
                    {simMediaSource === 'navradio' ? (
                      <Radio className="w-10 h-10 text-white/25" />
                    ) : (
                      <Music className="w-10 h-10 text-white/25" />
                    )}
                  </div>

                  {/* Top Row: 2 Source Buttons (Left = BT Music, Right = Radio) */}
                  <div className="relative z-10 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSimMediaSource('bluetooth');
                        setSimPlaying(true);
                      }}
                      className={`inline-flex items-center justify-center gap-1.5 h-9 sm:h-10 px-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                        simMediaSource === 'bluetooth'
                          ? 'bg-white text-indigo-950 shadow-sm'
                          : 'bg-white/12 text-white/80 border border-white/20 hover:bg-white/20 hover:text-white'
                      }`}
                    >
                      <Bluetooth className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                      <span>BT Music</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSimMediaSource('navradio');
                        setSimPlaying(true);
                      }}
                      className={`inline-flex items-center justify-center gap-1.5 h-9 sm:h-10 px-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                        simMediaSource === 'navradio'
                          ? 'bg-white text-indigo-950 shadow-sm'
                          : 'bg-white/12 text-white/80 border border-white/20 hover:bg-white/20 hover:text-white'
                      }`}
                    >
                      <Radio className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                      <span>Radio</span>
                    </button>
                  </div>

                  {/* Center Readout: Bluetooth Track Info (tap to open full BT Music Player) OR NavRadio+ */}
                  <div
                    role={simMediaSource === 'bluetooth' ? 'button' : undefined}
                    tabIndex={simMediaSource === 'bluetooth' ? 0 : undefined}
                    title={
                      simMediaSource === 'bluetooth'
                        ? 'Open full-screen Bluetooth Music Player'
                        : undefined
                    }
                    onClick={() => {
                      if (simMediaSource === 'bluetooth') {
                        openSimBtMusicPlayer();
                      }
                    }}
                    onKeyDown={(e) => {
                      if (
                        simMediaSource === 'bluetooth' &&
                        (e.key === 'Enter' || e.key === ' ')
                      ) {
                        e.preventDefault();
                        openSimBtMusicPlayer();
                      }
                    }}
                    className={`relative z-10 flex flex-col justify-center gap-1 ${
                      simMediaSource === 'bluetooth'
                        ? 'cursor-pointer rounded-xl hover:bg-white/5 transition-colors py-0.5'
                        : ''
                    }`}
                  >
                  {simMediaSource === 'bluetooth' ? (
                    <div className="relative z-10 text-center px-1 my-1">
                      <div className="text-xl sm:text-3xl font-bold text-white leading-tight line-clamp-2">
                        {currentTrack.title}
                      </div>
                      <div className="text-base sm:text-xl font-medium text-white/90 truncate mt-1">
                        {currentTrack.artist}
                      </div>
                    </div>
                  ) : (
                    <div className="relative z-10 text-center px-1 space-y-1.5 my-0.5">
                      <div className="flex items-center justify-center gap-2.5">
                        <div
                          style={{
                            background: `linear-gradient(135deg, ${currentStation.bgFrom} 0%, ${currentStation.bgTo} 100%)`,
                          }}
                          className="h-12 sm:h-14 px-3 rounded-xl border border-white/35 shadow-sm flex flex-col items-center justify-center shrink-0"
                        >
                          <span className="text-sm sm:text-base font-black tracking-tight text-white leading-none">
                            {currentStation.callsign}
                          </span>
                          <span className="text-[8px] sm:text-[9px] font-bold tracking-wider text-white/85 uppercase mt-0.5">
                            {currentStation.sub}
                          </span>
                        </div>
                        <div className="text-left min-w-0">
                          <div className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-white leading-tight">
                            {currentStation.freq}{' '}
                            <span className="text-xs sm:text-sm font-medium text-white/85">
                              MHz
                            </span>
                          </div>
                          <div className="text-xs sm:text-sm font-medium text-white/90 truncate">
                            {currentStation.rds}
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-4 gap-1.5">
                        {DEMO_STATIONS.map((st, idx) => (
                          <button
                            key={st.freq}
                            type="button"
                            onClick={() => {
                              setSimStationIdx(idx);
                              setSimPlaying(true);
                            }}
                            className={`text-center py-1 rounded text-xs sm:text-sm font-mono transition-colors cursor-pointer ${
                              simStationIdx === idx
                                ? 'bg-white text-indigo-950 font-bold'
                                : 'bg-white/15 text-white/90 font-medium hover:bg-white/25'
                            }`}
                          >
                            {st.freq}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Reactive Audio Visualizer Bars */}
                  <MediaVisualizerBars
                    isPlaying={simPlaying}
                    isRadio={simMediaSource === 'navradio'}
                    accentColor={palette.accent}
                    burstSeed={
                      simTrackIdx * 10 +
                      simStationIdx +
                      (simMediaSource === 'navradio' ? 100 : 0)
                    }
                  />
                  </div>

                  {/* Bottom Media Transport Row (Controls Active Source: BT Track or NavRadio+ Station) */}
                  <div className="relative z-10 flex items-center justify-center gap-8 sm:gap-12 pb-0.5">
                    <button
                      type="button"
                      aria-label={
                        simMediaSource === 'navradio'
                          ? 'Previous station'
                          : 'Previous track'
                      }
                      onClick={() => {
                        if (simMediaSource === 'navradio') {
                          setSimStationIdx(
                            (i) =>
                              (i - 1 + DEMO_STATIONS.length) %
                              DEMO_STATIONS.length
                          );
                        } else {
                          setSimTrackIdx(
                            (i) =>
                              (i - 1 + DEMO_TRACKS.length) % DEMO_TRACKS.length
                          );
                          setSimTrackElapsedSec(0);
                        }
                      }}
                      className="p-1.5 text-white/95 hover:text-white transition-transform active:scale-90 cursor-pointer"
                    >
                      <SkipBack className="w-7 h-7 sm:w-8 sm:h-8 fill-current" />
                    </button>
                    <button
                      type="button"
                      aria-label={
                        simMediaSource === 'navradio'
                          ? 'Mute or unmute radio'
                          : 'Play or pause'
                      }
                      onClick={() => setSimPlaying((p) => !p)}
                      style={{ color: palette.background }}
                      className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white shadow-md flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
                    >
                      {simPlaying ? (
                        <Pause className="w-6 h-6 sm:w-8 sm:h-8 fill-current" />
                      ) : (
                        <Play className="w-6 h-6 sm:w-8 sm:h-8 fill-current ml-0.5" />
                      )}
                    </button>
                    <button
                      type="button"
                      aria-label={
                        simMediaSource === 'navradio'
                          ? 'Next station'
                          : 'Next track'
                      }
                      onClick={() => {
                        if (simMediaSource === 'navradio') {
                          setSimStationIdx(
                            (i) => (i + 1) % DEMO_STATIONS.length
                          );
                        } else {
                          setSimTrackIdx((i) => (i + 1) % DEMO_TRACKS.length);
                          setSimTrackElapsedSec(0);
                        }
                      }}
                      className="p-1.5 text-white/95 hover:text-white transition-transform active:scale-90 cursor-pointer"
                    >
                      <SkipForward className="w-7 h-7 sm:w-8 sm:h-8 fill-current" />
                    </button>
                  </div>
                </div>

              {/* Lower 28% Spacer (Preserves Exact Card Size & Position) */}
              <div className="flex-[28] min-h-0" />
            </div>
          </div>

          {/* PAGE 2: Live GPS Weather Hero (38%) + Two Wide Android Widget Slots (62%) */}
          {(() => {
            const sampleWeathers = [
              {
                city: 'Austin',
                tempC: 22,
                feelsC: 23,
                highC: 26,
                lowC: 15,
                condition: 'Partly Cloudy',
                humidity: 48,
                windKmh: 14,
                kind: 'partly' as const,
                hourly: [
                  { time: '2 PM', tempC: 24, pop: 10, kind: 'sun' as const },
                  { time: '5 PM', tempC: 25, pop: 15, kind: 'partly' as const },
                  { time: '8 PM', tempC: 20, pop: 20, kind: 'partly' as const },
                  { time: '11 PM', tempC: 17, pop: 0, kind: 'partly' as const },
                ],
              },
              {
                city: 'Seattle',
                tempC: 12,
                feelsC: 10,
                highC: 14,
                lowC: 8,
                condition: 'Light Rain',
                humidity: 82,
                windKmh: 19,
                kind: 'rain' as const,
                hourly: [
                  { time: '2 PM', tempC: 12, pop: 75, kind: 'rain' as const },
                  { time: '5 PM', tempC: 11, pop: 60, kind: 'rain' as const },
                  { time: '8 PM', tempC: 10, pop: 40, kind: 'partly' as const },
                  { time: '11 PM', tempC: 9, pop: 25, kind: 'partly' as const },
                ],
              },
            ];
            const w = sampleWeathers[simWeatherIdx % sampleWeathers.length];
            const fmtT = (c: number) =>
              `${Math.round(simWeatherUseF ? (c * 9) / 5 + 32 : c)}°`;
            const fmtW = (kmh: number) =>
              simWeatherUseF
                ? `${Math.round(kmh * 0.621371)} mph`
                : `${Math.round(kmh)} km/h`;
            const renderWeatherIcon = (kind: 'sun' | 'partly' | 'rain', cls: string) =>
              kind === 'sun' ? (
                <Sun className={`${cls} text-yellow-300`} />
              ) : kind === 'rain' ? (
                <CloudRain className={`${cls} text-sky-300`} />
              ) : (
                <CloudSun className={`${cls} text-slate-100`} />
              );

            const isMph = launcherCfg.speedUnit === 'MPH';
            const tripDistVal = isMph ? simTripDistanceKm * 0.621371 : simTripDistanceKm;
            const tripDistText = tripDistVal >= 100 ? tripDistVal.toFixed(0) : tripDistVal.toFixed(1);
            const tripAvgKmh =
              simTripSeconds > 0 && simTripDistanceKm > 0
                ? (simTripDistanceKm / simTripSeconds) * 3600
                : 0;
            const tripAvgVal = Math.round(isMph ? tripAvgKmh * 0.621371 : tripAvgKmh);
            const tripMaxVal = Math.round(isMph ? simTripMaxKmh * 0.621371 : simTripMaxKmh);
            const fmtTripDuration = (sec: number) => {
              const safe = Math.max(0, Math.floor(sec));
              const hrs = Math.floor(safe / 3600);
              const mins = Math.floor((safe % 3600) / 60);
              const rem = safe % 60;
              return hrs > 0
                ? `${hrs}:${String(mins).padStart(2, '0')}`
                : `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
            };
            const cardinalPairs: [string, string][] = [
              ['N', 'North'],
              ['NE', 'Northeast'],
              ['E', 'East'],
              ['SE', 'Southeast'],
              ['S', 'South'],
              ['SW', 'Southwest'],
              ['W', 'West'],
              ['NW', 'Northwest'],
            ];
            const normHeading = ((simHeadingDeg % 360) + 360) % 360;
            const [cardShort, cardFull] =
              cardinalPairs[Math.floor(((normHeading + 22.5) % 360) / 45)];
            const elevDisplay = Math.round(isMph ? simElevationM * 3.28084 : simElevationM);

            const renderWidgetCard = (
              slotName: 'top' | 'bottom',
              kind: 'empty' | 'trip' | 'compass' | 'navradio' | 'spotify' | 'calendar' | 'obd'
            ) => (
              <div
                style={{
                  backgroundColor: `${palette.cardBg}58`,
                  borderColor: `${palette.border}44`,
                }}
                className="flex-1 rounded-2xl border backdrop-blur-md relative overflow-hidden min-h-0 flex flex-col justify-center"
              >
                {kind === 'empty' ? (
                  <button
                    type="button"
                    onClick={() => setSimWidgetPickerSlot(slotName)}
                    className="w-full h-full flex flex-col items-center justify-center gap-1.5 px-4 text-center hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <Plus className="w-6 h-6 sm:w-7 sm:h-7 text-white/85" />
                    <span className="text-sm sm:text-base font-bold text-white">
                      {slotName === 'top' ? 'Add Widget' : 'Add Second Widget'}
                    </span>
                    <span className="text-[11px] sm:text-xs text-white/70">
                      Tap to add GPS Trip Computer, Compass, or any Android app widget
                    </span>
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      aria-label="Manage widget"
                      onClick={() => setSimWidgetPickerSlot(slotName)}
                      className="absolute top-1.5 right-1.5 z-10 w-8 h-8 rounded-lg flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <MoreVertical className="w-4 h-4" />
                    </button>
                    {kind === 'trip' && (
                      <div className="w-full h-full px-4 py-2.5 flex flex-col justify-between">
                        <div className="flex items-center justify-between pr-8">
                          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-white/75">
                            GPS Trip Computer
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setSimTripDistanceKm(0);
                              setSimTripSeconds(0);
                              setSimTripMaxKmh(0);
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-white/12 hover:bg-white/22 border border-white/20 text-[11px] font-semibold text-white cursor-pointer transition-colors"
                          >
                            <RotateCcw className="w-3 h-3" />
                            <span>Reset</span>
                          </button>
                        </div>
                        <div className="flex-1 grid grid-cols-4 items-center divide-x divide-white/15">
                          <div className="text-center px-1">
                            <div className="text-[10px] font-mono font-semibold text-white/65">DISTANCE</div>
                            <div className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-white leading-tight">
                              {tripDistText}
                            </div>
                            <div className="text-[11px] text-white/75">{isMph ? 'mi' : 'km'}</div>
                          </div>
                          <div className="text-center px-1">
                            <div className="text-[10px] font-mono font-semibold text-white/65">DRIVE TIME</div>
                            <div className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-white leading-tight">
                              {fmtTripDuration(simTripSeconds)}
                            </div>
                            <div className="text-[11px] text-white/75">active</div>
                          </div>
                          <div className="text-center px-1">
                            <div className="text-[10px] font-mono font-semibold text-white/65">AVG SPEED</div>
                            <div className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-white leading-tight">
                              {tripAvgVal}
                            </div>
                            <div className="text-[11px] text-white/75">{isMph ? 'mph' : 'km/h'}</div>
                          </div>
                          <div className="text-center px-1">
                            <div className="text-[10px] font-mono font-semibold text-white/65">MAX SPEED</div>
                            <div className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-white leading-tight">
                              {tripMaxVal}
                            </div>
                            <div className="text-[11px] text-white/75">{isMph ? 'mph' : 'km/h'}</div>
                          </div>
                        </div>
                      </div>
                    )}
                    {kind === 'compass' && (
                      <div className="w-full h-full px-4 py-2.5 pr-10 flex items-center justify-between gap-3">
                        <button
                          type="button"
                          title="Click to rotate simulated heading"
                          onClick={() => setSimHeadingDeg((h) => (h + 45) % 360)}
                          className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 cursor-pointer"
                        >
                          <svg viewBox="0 0 100 100" className="w-full h-full">
                            <circle cx="50" cy="50" r="46" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" />
                            {Array.from({ length: 36 }).map((_, i) => {
                              const major = i % 9 === 0;
                              return (
                                <line
                                  key={i}
                                  x1="50"
                                  y1="6"
                                  x2="50"
                                  y2={major ? '13' : '9.5'}
                                  stroke={major ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.28)'}
                                  strokeWidth={major ? '1.8' : '1'}
                                  strokeLinecap="round"
                                  transform={`rotate(${i * 10} 50 50)`}
                                />
                              );
                            })}
                            <text x="50" y="23" textAnchor="middle" fill="#F87171" fontSize="11" fontWeight="700">N</text>
                            <text x="80" y="54" textAnchor="middle" fill="rgba(255,255,255,0.85)" fontSize="10" fontWeight="700">E</text>
                            <text x="50" y="84" textAnchor="middle" fill="rgba(255,255,255,0.85)" fontSize="10" fontWeight="700">S</text>
                            <text x="20" y="54" textAnchor="middle" fill="rgba(255,255,255,0.85)" fontSize="10" fontWeight="700">W</text>
                            <g
                              style={{
                                transform: `rotate(${normHeading}deg)`,
                                transformOrigin: '50px 50px',
                                transition: 'transform 300ms ease-out',
                              }}
                            >
                              <polygon points="50,23 44.5,50 55.5,50" fill="#F87171" />
                              <polygon points="50,72 44.5,50 55.5,50" fill="rgba(255,255,255,0.82)" />
                            </g>
                            <circle cx="50" cy="50" r="4.5" fill="#FFFFFF" stroke={palette.accent} strokeWidth="2" />
                          </svg>
                        </button>

                        <div className="flex-1 min-w-0">
                          <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-white/65">
                            GPS Compass
                          </div>
                          <div className="text-3xl sm:text-4xl font-bold text-white leading-none mt-0.5">
                            {cardShort}
                          </div>
                          <div className="text-xs sm:text-sm font-semibold text-white/90 tabular-nums mt-1 truncate">
                            {cardFull} · {String(Math.round(normHeading)).padStart(3, '0')}°
                          </div>
                          <div className="text-[11px] text-white/65 truncate">
                            GPS Lock · ±4m
                          </div>
                        </div>

                        <div className="border-l border-white/15 pl-4 text-center shrink-0">
                          <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-white/65">
                            Elevation
                          </div>
                          <div className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-white leading-tight mt-0.5">
                            {elevDisplay}
                          </div>
                          <div className="text-xs text-white/75">{isMph ? 'ft' : 'm'}</div>
                        </div>
                      </div>
                    )}
                    {kind === 'navradio' && (
                      <div className="px-4 py-3 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                            <Radio className="w-6 h-6 text-white" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs text-white/70 font-medium">NavRadio+ Widget</div>
                            <div className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-white leading-tight">
                              {currentStation.freq} MHz
                            </div>
                            <div className="text-xs text-white/85 truncate">{currentStation.rds}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0 pr-6">
                          {DEMO_STATIONS.slice(0, 3).map((st, idx) => (
                            <button
                              key={st.freq}
                              type="button"
                              onClick={() => setSimStationIdx(idx)}
                              className={`px-2.5 py-1.5 rounded-lg text-xs font-mono cursor-pointer transition-colors ${
                                simStationIdx === idx
                                  ? 'bg-white text-indigo-950 font-bold'
                                  : 'bg-white/12 text-white/85 hover:bg-white/20'
                              }`}
                            >
                              {st.freq}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                    {kind === 'spotify' && (
                      <div className="px-4 py-3 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-11 h-11 rounded-xl bg-emerald-500/25 border border-emerald-400/35 flex items-center justify-center shrink-0">
                            <Music className="w-5 h-5 text-emerald-300" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs text-white/70">Spotify Widget</div>
                            <div className="text-base sm:text-lg font-bold text-white truncate">
                              {currentTrack.title}
                            </div>
                            <div className="text-xs text-white/80 truncate">{currentTrack.artist}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0 pr-6">
                          <button
                            type="button"
                            onClick={() => setSimPlaying((p) => !p)}
                            className="w-10 h-10 rounded-full bg-white text-slate-950 flex items-center justify-center cursor-pointer"
                          >
                            {simPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
                          </button>
                          <button
                            type="button"
                            onClick={() => setSimTrackIdx((i) => (i + 1) % DEMO_TRACKS.length)}
                            className="w-9 h-9 rounded-full bg-white/15 text-white flex items-center justify-center cursor-pointer"
                          >
                            <SkipForward className="w-4 h-4 fill-current" />
                          </button>
                        </div>
                      </div>
                    )}
                    {kind === 'calendar' && (
                      <div className="px-4 py-3 flex items-center justify-between gap-4 pr-10">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-11 h-11 rounded-xl bg-sky-500/20 border border-sky-300/30 flex items-center justify-center shrink-0">
                            <Calendar className="w-5 h-5 text-sky-200" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs text-white/70">Up Next · Today</div>
                            <div className="text-base sm:text-lg font-bold text-white truncate">
                              Service Drop-off &amp; Tire Rotation
                            </div>
                            <div className="text-xs text-white/80 tabular-nums">
                              2:30 PM – 3:15 PM · Westside Auto
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                    {kind === 'obd' && (
                      <div className="px-4 py-3 flex items-center justify-between gap-4 pr-10">
                        <div className="flex items-center gap-3">
                          <div className="w-11 h-11 rounded-xl bg-amber-500/20 border border-amber-300/30 flex items-center justify-center shrink-0">
                            <Gauge className="w-5 h-5 text-amber-300" />
                          </div>
                          <div>
                            <div className="text-xs text-white/70">Torque / OBD Widget</div>
                            <div className="flex items-center gap-4 mt-0.5 text-sm sm:text-base font-bold font-mono tabular-nums text-white">
                              <span>14.2V</span>
                              <span className="text-white/40">·</span>
                              <span>192°F Coolant</span>
                              <span className="text-white/40">·</span>
                              <span>2,150 RPM</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            );

            return (
              <div className="w-1/2 h-full flex gap-3 sm:gap-4 px-4 sm:px-5 pb-1 min-h-0 min-w-0 shrink-0">
                {/* LEFT 38%: Live GPS Weather Hero Card */}
                <div
                  style={{
                    backgroundColor: `${palette.cardBg}58`,
                    borderColor: `${palette.border}44`,
                  }}
                  className="w-[38%] h-full rounded-2xl border backdrop-blur-md p-3.5 sm:p-4 flex flex-col justify-between min-h-0 shrink-0"
                >
                  {/* Top Bar: Location + °F/°C + Refresh */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm sm:text-base font-bold text-white truncate">
                      {w.city}
                    </span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => setSimWeatherUseF((f) => !f)}
                        className="h-7 px-2.5 rounded-lg bg-white/15 hover:bg-white/25 border border-white/20 text-xs font-bold text-white cursor-pointer transition-colors"
                      >
                        {simWeatherUseF ? '°F' : '°C'}
                      </button>
                      <button
                        type="button"
                        aria-label="Refresh weather"
                        onClick={() => {
                          setSimWeatherRefreshing(true);
                          setTimeout(() => {
                            setSimWeatherIdx((i) => i + 1);
                            setSimWeatherUpdatedLabel('Updated just now');
                            setSimWeatherRefreshing(false);
                          }, 250);
                        }}
                        className="w-7 h-7 rounded-lg bg-white/15 hover:bg-white/25 border border-white/20 flex items-center justify-center text-white cursor-pointer transition-colors"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${simWeatherRefreshing ? 'animate-spin' : ''}`} />
                      </button>
                    </div>
                  </div>

                  {/* Hero Temperature & Icon */}
                  <div className="flex items-center gap-3 my-1">
                    {renderWeatherIcon(w.kind, 'w-11 h-11 sm:w-14 sm:h-14 shrink-0')}
                    <div className="min-w-0">
                      <div className="text-4xl sm:text-5xl font-bold tabular-nums text-white leading-none">
                        {fmtT(w.tempC)}
                      </div>
                      <div className="text-xs sm:text-sm font-semibold text-white/90 mt-1 truncate">
                        {w.condition}
                      </div>
                    </div>
                  </div>

                  {/* Unboxed Secondary Weather Metadata */}
                  <div className="space-y-0.5">
                    <div className="text-xs sm:text-sm font-semibold text-white/90 tabular-nums">
                      H {fmtT(w.highC)} <span aria-hidden="true">·</span> L {fmtT(w.lowC)}
                    </div>
                    <div className="text-[11px] sm:text-xs text-white/75 tabular-nums truncate">
                      Feels {fmtT(w.feelsC)} · Humidity {w.humidity}% · Wind {fmtW(w.windKmh)}
                    </div>
                  </div>

                  {/* Hairline Divider + 4-Step Upcoming Forecast */}
                  <div className="border-t border-white/15 pt-2.5 grid grid-cols-4 gap-1 text-center">
                    {w.hourly.map((h) => (
                      <div key={h.time} className="flex flex-col items-center gap-0.5">
                        <span className="text-[10px] text-white/70 tabular-nums">{h.time}</span>
                        {renderWeatherIcon(h.kind, 'w-4 h-4 sm:w-5 sm:h-5 my-0.5')}
                        <span className="text-xs sm:text-sm font-bold text-white tabular-nums">
                          {fmtT(h.tempC)}
                        </span>
                        <span className="text-[10px] text-sky-300 tabular-nums h-3">
                          {h.pop >= 10 ? `${h.pop}%` : ''}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="text-[10px] text-white/55 truncate">
                    {simWeatherUpdatedLabel} · Free Open-Meteo GPS
                  </div>
                </div>

                {/* RIGHT 62%: Two Wide Stacked Android Widget Slots */}
                <div className="flex-1 h-full flex flex-col gap-3 min-h-0 min-w-0">
                  {renderWidgetCard('top', simWidgetTop)}
                  {renderWidgetCard('bottom', simWidgetBottom)}
                </div>
              </div>
            );
          })()}
            </div>
          </div>

          {/* PAGE INDICATOR DOTS (Click or Swipe to Switch Dashboard / Widgets Page) */}
          <div className="relative z-10 h-5 flex items-center justify-center gap-1 shrink-0">
            <button
              type="button"
              aria-label="Dashboard Page 1"
              onClick={() => setSimHomePage(0)}
              className="px-2.5 py-1 flex items-center justify-center cursor-pointer"
            >
              <span
                className={`h-1.5 rounded-full transition-all ${
                  simHomePage === 0 ? 'w-5 bg-white' : 'w-1.5 bg-white/40 hover:bg-white/65'
                }`}
              />
            </button>
            <button
              type="button"
              aria-label="Weather and Widgets Page 2"
              onClick={() => setSimHomePage(1)}
              className="px-2.5 py-1 flex items-center justify-center cursor-pointer"
            >
              <span
                className={`h-1.5 rounded-full transition-all ${
                  simHomePage === 1 ? 'w-5 bg-white' : 'w-1.5 bg-white/40 hover:bg-white/65'
                }`}
              />
            </button>
          </div>

          {/* Simulator Widget Picker Modal for Page 2 Slots */}
          {simWidgetPickerSlot && (
            <div className="absolute inset-0 z-30 bg-black/65 backdrop-blur-sm flex items-center justify-center p-6">
              <div
                style={{
                  backgroundColor: palette.background,
                  borderColor: `${palette.border}66`,
                }}
                className="w-full max-w-md rounded-2xl border p-4 space-y-3 text-white shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold font-display">
                    {simWidgetPickerSlot === 'top' ? 'Top Widget Slot' : 'Bottom Widget Slot'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSimWidgetPickerSlot(null)}
                    className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-1.5">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-white/60">
                    Built-In Driving Widgets
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        if (simWidgetPickerSlot === 'top') setSimWidgetTop('trip');
                        else setSimWidgetBottom('trip');
                        setSimWidgetPickerSlot(null);
                      }}
                      className="px-3 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-xs font-semibold text-left cursor-pointer transition-colors flex items-center gap-2"
                    >
                      <Gauge className="w-4 h-4 shrink-0 text-sky-300" />
                      <span>GPS Trip Computer</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (simWidgetPickerSlot === 'top') setSimWidgetTop('compass');
                        else setSimWidgetBottom('compass');
                        setSimWidgetPickerSlot(null);
                      }}
                      className="px-3 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-xs font-semibold text-left cursor-pointer transition-colors flex items-center gap-2"
                    >
                      <Compass className="w-4 h-4 shrink-0 text-rose-300" />
                      <span>GPS Compass</span>
                    </button>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-white/60">
                    Android App Widgets (Preview)
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {(
                      [
                        { id: 'navradio', label: 'NavRadio+ Mini' },
                        { id: 'spotify', label: 'Spotify Player' },
                        { id: 'calendar', label: 'Calendar Agenda' },
                        { id: 'obd', label: 'OBD-II Gauges' },
                      ] as const
                    ).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          if (simWidgetPickerSlot === 'top') setSimWidgetTop(item.id);
                          else setSimWidgetBottom(item.id);
                          setSimWidgetPickerSlot(null);
                        }}
                        className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold text-left cursor-pointer transition-colors"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (simWidgetPickerSlot === 'top') setSimWidgetTop('empty');
                    else setSimWidgetBottom('empty');
                    setSimWidgetPickerSlot(null);
                  }}
                  className="w-full py-2 rounded-xl bg-white/5 hover:bg-rose-500/25 border border-white/15 text-xs font-semibold text-white/80 hover:text-white cursor-pointer transition-colors"
                >
                  Clear / Remove Widget
                </button>
              </div>
            </div>
          )}

          {/* BOTTOM 7-ICON-ONLY DOCK BAR (Taller bar & larger Material Icons) */}
          <div
            style={{
              backgroundColor: `${palette.dockBg}80`,
              borderColor: `${palette.border}33`,
            }}
            className="relative z-10 h-14 sm:h-[72px] border-t px-4 sm:px-6 flex items-center justify-around shrink-0"
          >
            {launcherCfg.dockSlots.map((slot) => (
              <button
                key={slot.slotIndex}
                type="button"
                title={`${slot.label} (${slot.packageName}) — Long-press on unit to change app or Material icon`}
                aria-label={slot.label}
                onClick={() => handleDockPreviewClick(slot.slotIndex)}
                className="flex-1 h-full flex items-center justify-center text-white/95 hover:text-white hover:scale-110 transition-all cursor-pointer"
              >
                {renderDockIcon(slot.iconKey, 'w-7 h-7 sm:w-9 sm:h-9')}
              </button>
            ))}
          </div>

          {/* Interactive App Drawer Overlay inside 1280x720 Preview */}
          {simDrawerOpen && (
            <div
              style={{ backgroundColor: palette.background }}
              className="absolute inset-0 z-20 p-5 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold font-display text-white">
                  App Drawer (Tap to open · Pin any app to bottom bar)
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSimDrawerOpen(false);
                    setSimPinTarget(null);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white text-indigo-950 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Close</span>
                </button>
              </div>

              {simPinTarget && (
                <div
                  style={{
                    backgroundColor: `${palette.cardBg}B8`,
                    borderColor: `${palette.border}77`,
                  }}
                  className="rounded-xl border px-3 py-2 flex flex-wrap items-center justify-between gap-2"
                >
                  <span className="text-xs font-semibold text-white">
                    Add <span className="underline">{simPinTarget.label}</span> to bottom bar slot:
                  </span>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {launcherCfg.dockSlots.map((slot) => (
                      <button
                        key={slot.slotIndex}
                        type="button"
                        onClick={() => {
                          setLauncherCfg((prev) => ({
                            ...prev,
                            dockSlots: prev.dockSlots.map((s) =>
                              s.slotIndex === slot.slotIndex
                                ? {
                                    ...s,
                                    presetId: simPinTarget.presetId,
                                    label: simPinTarget.label,
                                    packageName:
                                      simPinTarget.actionType === 'comaps'
                                        ? prev.comapsPackage
                                        : simPinTarget.packageName,
                                    iconKey: simPinTarget.iconKey,
                                    actionType: simPinTarget.actionType,
                                  }
                                : s
                            ),
                          }));
                          setSimPinTarget(null);
                        }}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white/15 hover:bg-white text-white hover:text-indigo-950 text-[11px] font-mono font-semibold transition-colors cursor-pointer"
                        title={`Replace Slot #${slot.slotIndex + 1} (${slot.label})`}
                      >
                        {renderDockIcon(slot.iconKey, 'w-3.5 h-3.5')}
                        <span>#{slot.slotIndex + 1}</span>
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setSimPinTarget(null)}
                      className="px-2 py-1 rounded-lg text-[11px] text-white/75 hover:text-white cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 flex-1 min-h-0 overflow-y-auto">
                {(
                  [
                    {
                      presetId: 'launcher-options',
                      label: 'Launcher Options',
                      packageName: '__LAUNCHER_SETTINGS__',
                      iconKey: 'settings' as DockIconKey,
                      actionType: 'launcher-settings' as const,
                    },
                    {
                      presetId: 'phone-dialer',
                      label: 'Phone',
                      packageName: '__PHONE_DIALER__',
                      iconKey: 'phone' as DockIconKey,
                      actionType: 'phone' as const,
                    },
                    {
                      presetId: 'bt-music-player',
                      label: 'BT Music',
                      packageName: '__BT_MUSIC__',
                      iconKey: 'music' as DockIconKey,
                      actionType: 'bt-music' as const,
                    },
                    {
                      presetId: 'comaps',
                      label: 'CoMaps',
                      packageName: 'app.comaps.google',
                      iconKey: 'navigation' as DockIconKey,
                      actionType: 'comaps' as const,
                    },
                    {
                      presetId: 'navradio-plus',
                      label: 'NavRadio+',
                      packageName: 'com.navimods.radio',
                      iconKey: 'radio' as DockIconKey,
                      actionType: 'app' as const,
                    },
                    {
                      presetId: 'bt-music',
                      label: 'Bluetooth',
                      packageName: 'com.hcn.bluetooth',
                      iconKey: 'bluetooth' as DockIconKey,
                      actionType: 'app' as const,
                    },
                    {
                      presetId: 'zlink',
                      label: 'ZLINK5',
                      packageName: 'com.zjinnova.zlink',
                      iconKey: 'zlink' as DockIconKey,
                      actionType: 'app' as const,
                    },
                    {
                      presetId: 'spotify',
                      label: 'Spotify',
                      packageName: 'com.spotify.music',
                      iconKey: 'spotify' as DockIconKey,
                      actionType: 'app' as const,
                    },
                    {
                      presetId: 'poweramp',
                      label: 'Poweramp',
                      packageName: 'com.maxmpz.audioplayer',
                      iconKey: 'poweramp' as DockIconKey,
                      actionType: 'app' as const,
                    },
                    {
                      presetId: 'car-settings',
                      label: 'Car Settings',
                      packageName: 'com.hcn.autosetting',
                      iconKey: 'tune' as DockIconKey,
                      actionType: 'app' as const,
                    },
                    {
                      presetId: 'dsp-eq',
                      label: 'EQ / DSP',
                      packageName: 'com.hcn.eq',
                      iconKey: 'equalizer' as DockIconKey,
                      actionType: 'app' as const,
                    },
                    {
                      presetId: 'video-player',
                      label: 'Video',
                      packageName: 'com.hcn.video',
                      iconKey: 'video' as DockIconKey,
                      actionType: 'app' as const,
                    },
                    {
                      presetId: 'phone',
                      label: 'BT Phone',
                      packageName: 'com.hcn.phone',
                      iconKey: 'phone' as DockIconKey,
                      actionType: 'app' as const,
                    },
                    {
                      presetId: 'yt-music',
                      label: 'YT Music',
                      packageName: 'com.google.android.apps.youtube.music',
                      iconKey: 'yt_music' as DockIconKey,
                      actionType: 'app' as const,
                    },
                  ]
                ).map((item) => (
                  <div
                    key={item.label}
                    style={{
                      backgroundColor: `${palette.cardBg}77`,
                      borderColor:
                        simPinTarget?.label === item.label
                          ? '#FFFFFF'
                          : `${palette.border}55`,
                    }}
                    className="rounded-xl border text-white flex flex-col items-center justify-between p-2 gap-1 hover:brightness-110 transition-all"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setSimDrawerOpen(false);
                        setSimPinTarget(null);
                        if (item.actionType === 'launcher-settings') {
                          setSimSettingsOpen(true);
                        } else if (item.actionType === 'phone') {
                          setSimPhoneOpen(true);
                        } else if (item.actionType === 'bt-music') {
                          openSimBtMusicPlayer();
                        }
                      }}
                      className="flex-1 w-full flex flex-col items-center justify-center gap-1 cursor-pointer"
                    >
                      {renderDockIcon(item.iconKey, 'w-5 h-5 sm:w-6 sm:h-6')}
                      <span className="text-[11px] sm:text-xs font-medium leading-tight text-center">
                        {item.label}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSimPinTarget(item)}
                      className="w-full py-0.5 rounded-md bg-white/12 hover:bg-white/25 text-[10px] font-mono text-white/85 transition-colors cursor-pointer"
                    >
                      + Bottom Bar
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Interactive Built-In Full-Screen Borderless Bluetooth Music Player Overlay */}
          {simBtMusicOpen && (
            <div
              style={{
                background: `linear-gradient(135deg, ${palette.bgGradientStart} 0%, ${palette.bgGradientEnd} 100%)`,
              }}
              className="absolute inset-0 z-20 px-5 sm:px-7 py-4 sm:py-5 flex flex-col justify-between gap-3 sm:gap-4 select-none"
            >
              {/* Header Bar */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-7 h-7 sm:w-9 sm:h-9 text-white shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M11.15,8.91L7.04,4.8H6.32v5.46L3.02,6.96L2,7.98L6.02,12L2,16.02l1.02,1.02l3.3,-3.3V19.2h0.72l4.11,-4.11L8.06,12L11.15,8.91zM7.76,7.56l1.35,1.35l-1.35,1.35V7.56zM9.11,15.09l-1.35,1.35v-2.7L9.11,15.09z" />
                    <path d="M17,4.8v8.44c-0.47,-0.27 -1.02,-0.44 -1.6,-0.44c-1.77,0 -3.2,1.43 -3.2,3.2s1.43,3.2 3.2,3.2s3.2,-1.43 3.2,-3.2V8h3.2V4.8H17z" />
                  </svg>
                  <span className="text-lg sm:text-2xl font-bold text-white font-display truncate">
                    {simBtConnectedDevice ?? 'Not Connected'}
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setSimBtMusicOpen(false)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/12 hover:bg-white/22 border border-white/20 text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Close</span>
                  </button>
                </div>
              </div>

              {/* Center 2-Column Hero: Left Reactive Visualizer + Right Multi-Line Wrapping Track Info */}
              <div className="flex-1 grid grid-cols-12 gap-5 sm:gap-7 items-center min-h-0">
                <div
                  style={{
                    background: `linear-gradient(145deg, ${palette.accentSoft}99 0%, ${palette.surfaceAlt}CC 100%)`,
                    borderColor: `${palette.border}55`,
                  }}
                  className="col-span-5 h-full max-h-[260px] rounded-2xl border backdrop-blur-md p-4 sm:p-5 flex flex-col justify-end min-h-0 overflow-hidden"
                >
                  <div className="flex-1 min-h-0">
                    <MediaVisualizerBars
                      isPlaying={simPlaying}
                      isRadio={false}
                      accentColor={palette.accent}
                      burstSeed={simTrackIdx * 10}
                      size="player"
                    />
                  </div>
                </div>

                <div className="col-span-7 flex flex-col justify-center min-w-0 pr-1 sm:pr-3">
                  <div className="text-2xl sm:text-4xl font-bold text-white leading-tight break-words">
                    {currentTrack.title}
                  </div>
                  <div className="text-base sm:text-2xl font-medium text-white/80 mt-2.5 leading-snug break-words">
                    {currentTrack.album}
                  </div>
                  <div className="text-base sm:text-xl font-normal text-white/65 mt-1 leading-snug break-words">
                    {currentTrack.artist}
                  </div>
                </div>
              </div>

              {/* Progress Bar + Timestamps */}
              <div className="space-y-1.5 px-1">
                <div className="relative h-5 flex items-center">
                  <div className="w-full h-1.5 rounded-full bg-white/25 overflow-hidden">
                    <div
                      style={{
                        width: `${Math.min(
                          100,
                          (simTrackElapsedSec / Math.max(1, currentTrack.durationSec)) * 100
                        )}%`,
                      }}
                      className="h-full bg-white rounded-full transition-[width] duration-300"
                    />
                  </div>
                  <input
                    type="range"
                    aria-label="Track progress"
                    min={0}
                    max={currentTrack.durationSec}
                    value={Math.min(simTrackElapsedSec, currentTrack.durationSec)}
                    onChange={(e) => setSimTrackElapsedSec(Number(e.target.value))}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                </div>
                <div className="flex items-center justify-between text-xs sm:text-sm font-mono tabular-nums text-white/80">
                  <span>{formatSimTrackClock(simTrackElapsedSec)}</span>
                  <span>{formatSimTrackClock(currentTrack.durationSec)}</span>
                </div>
              </div>

              {/* Large Centered Transport Controls */}
              <div className="flex items-center justify-center gap-12 sm:gap-20 pb-1">
                <button
                  type="button"
                  aria-label="Previous track"
                  onClick={() => {
                    setSimTrackIdx(
                      (i) => (i - 1 + DEMO_TRACKS.length) % DEMO_TRACKS.length
                    );
                    setSimTrackElapsedSec(0);
                  }}
                  className="p-2 text-white/95 hover:text-white transition-transform active:scale-90 cursor-pointer"
                >
                  <SkipBack className="w-8 h-8 sm:w-10 sm:h-10 fill-current" />
                </button>
                <button
                  type="button"
                  aria-label={simPlaying ? 'Pause' : 'Play'}
                  onClick={() => setSimPlaying((p) => !p)}
                  style={{ color: palette.accent }}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white shadow-lg flex items-center justify-center hover:scale-105 transition-transform active:scale-95 cursor-pointer"
                >
                  {simPlaying ? (
                    <Pause className="w-8 h-8 sm:w-10 sm:h-10 fill-current" />
                  ) : (
                    <Play className="w-8 h-8 sm:w-10 sm:h-10 fill-current ml-1" />
                  )}
                </button>
                <button
                  type="button"
                  aria-label="Next track"
                  onClick={() => {
                    setSimTrackIdx((i) => (i + 1) % DEMO_TRACKS.length);
                    setSimTrackElapsedSec(0);
                  }}
                  className="p-2 text-white/95 hover:text-white transition-transform active:scale-90 cursor-pointer"
                >
                  <SkipForward className="w-8 h-8 sm:w-10 sm:h-10 fill-current" />
                </button>
              </div>
            </div>
          )}

          {/* Interactive Built-In Phone Dialer & Phonebook Overlay inside 1280x720 Preview */}
          {simPhoneOpen && (
            <div
              style={{ backgroundColor: palette.background }}
              className="absolute inset-0 z-20 p-4 sm:p-5 flex flex-col gap-3"
            >
              {/* Header: Connected Phone + 4 Tabs + BT Settings + Close */}
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2 min-w-0">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-white shrink-0" />
                  <span className="text-base sm:text-lg font-bold text-white font-display">
                    Phone
                  </span>
                  <span className="text-xs sm:text-sm text-white/75 truncate">
                    · {simBtConnectedDevice ?? 'Not Connected'}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  {(
                    [
                      ['dialer', 'Dialer'],
                      ['favorites', 'Favorites'],
                      ['contacts', 'Phonebook'],
                      ['recents', 'Recents'],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        setSimPhoneTab(key);
                        setSimShowAddFav(false);
                      }}
                      className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                        simPhoneTab === key
                          ? 'bg-white text-indigo-950'
                          : 'bg-white/12 text-white/85 hover:bg-white/20'
                      }`}
                    >
                      {label}
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() => {
                      setSimPhoneOpen(false);
                      setSimBtAppOpen(true);
                    }}
                    className="ml-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white/12 hover:bg-white/20 text-white border border-white/15 cursor-pointer whitespace-nowrap"
                  >
                    BT Settings
                  </button>

                  <button
                    type="button"
                    onClick={() => setSimPhoneOpen(false)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-white text-indigo-950 cursor-pointer whitespace-nowrap"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Close</span>
                  </button>
                </div>
              </div>

              {/* Active Simulated Bluetooth Call Banner */}
              {simActiveCall && (
                <div className="rounded-xl bg-emerald-600/25 border border-emerald-400/40 px-4 py-2 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-white truncate">
                        Calling {simActiveCall.name}
                      </div>
                      <div className="text-xs text-emerald-200 font-mono tabular-nums">
                        Bluetooth Hands-Free · {Math.floor(simActiveCall.seconds / 60)}:
                        {String(simActiveCall.seconds % 60).padStart(2, '0')}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSimActiveCall(null)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500 hover:bg-rose-400 text-white text-xs font-bold cursor-pointer shrink-0"
                  >
                    <PhoneOff className="w-3.5 h-3.5" />
                    <span>End Call</span>
                  </button>
                </div>
              )}

              {/* Add Custom Favorite Inline Form */}
              {simShowAddFav && (
                <div
                  style={{
                    backgroundColor: `${palette.cardBg}88`,
                    borderColor: `${palette.border}55`,
                  }}
                  className="rounded-xl border p-3 flex flex-wrap items-center gap-2"
                >
                  <input
                    type="text"
                    value={simNewFavName}
                    onChange={(e) => setSimNewFavName(e.target.value)}
                    placeholder="Contact name (e.g. Home)"
                    className="flex-1 min-w-[140px] h-9 px-3 rounded-lg bg-white/10 border border-white/20 text-xs text-white placeholder:text-white/50 outline-none"
                  />
                  <input
                    type="tel"
                    value={simNewFavNumber}
                    onChange={(e) => setSimNewFavNumber(e.target.value)}
                    placeholder="Phone number"
                    className="flex-1 min-w-[140px] h-9 px-3 rounded-lg bg-white/10 border border-white/20 text-xs text-white placeholder:text-white/50 outline-none font-mono"
                  />
                  <button
                    type="button"
                    onClick={handleSimSaveNewFavorite}
                    className="h-9 px-4 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-white text-xs font-bold cursor-pointer"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => setSimShowAddFav(false)}
                    className="h-9 px-3 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              )}

              {/* TAB 1: DIALER */}
              {simPhoneTab === 'dialer' && (
                <div className="grid grid-cols-12 gap-3.5 flex-1 min-h-0">
                  {/* Left: Display + Actions */}
                  <div className="col-span-5 flex flex-col gap-2.5 min-h-0">
                    <div
                      style={{
                        backgroundColor: `${palette.cardBg}70`,
                        borderColor: `${palette.border}55`,
                      }}
                      className="flex-1 rounded-xl border p-4 flex flex-col items-center justify-center text-center min-h-0"
                    >
                      <div className="text-xl sm:text-3xl font-bold font-mono tabular-nums text-white truncate max-w-full">
                        {simDialedNumber ? (
                          formatSimPhone(simDialedNumber)
                        ) : (
                          <span className="text-white/35">Enter number</span>
                        )}
                      </div>
                      <div className="text-xs sm:text-sm text-white/75 mt-2 truncate max-w-full">
                        {simDialMatch
                          ? simDialMatch.name
                          : simDialedNumber
                          ? 'Ready to call via Bluetooth'
                          : 'Tap digits to dial via Bluetooth'}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setSimDialedNumber((n) => n.slice(0, -1))}
                        onDoubleClick={() => setSimDialedNumber('')}
                        className="h-11 rounded-xl bg-white/12 hover:bg-white/20 border border-white/15 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Delete className="w-4 h-4" />
                        <span>Delete</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setSimNewFavNumber(simDialedNumber);
                          setSimNewFavName(simDialMatch?.name ?? '');
                          setSimShowAddFav(true);
                        }}
                        className="h-11 rounded-xl bg-white/12 hover:bg-white/20 border border-white/15 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Star className="w-4 h-4" />
                        <span>Save Fav</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSimPlaceCall(simDialedNumber)}
                      className="h-13 sm:h-14 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white text-base sm:text-lg font-bold inline-flex items-center justify-center gap-2 shadow-lg cursor-pointer transition-colors"
                    >
                      <Phone className="w-5 h-5" />
                      <span>Call</span>
                    </button>
                  </div>

                  {/* Right: 3x4 Oversized Car Keypad */}
                  <div className="col-span-7 grid grid-cols-3 grid-rows-4 gap-2 min-h-0">
                    {(
                      [
                        ['1', ''],
                        ['2', 'ABC'],
                        ['3', 'DEF'],
                        ['4', 'GHI'],
                        ['5', 'JKL'],
                        ['6', 'MNO'],
                        ['7', 'PQRS'],
                        ['8', 'TUV'],
                        ['9', 'WXYZ'],
                        ['*', ''],
                        ['0', '+'],
                        ['#', ''],
                      ] as const
                    ).map(([digit, sub]) => (
                      <button
                        key={digit}
                        type="button"
                        onClick={() =>
                          setSimDialedNumber((n) => (n.length < 20 ? n + digit : n))
                        }
                        className="rounded-xl bg-white/12 hover:bg-white/22 active:scale-[0.98] border border-white/15 flex flex-col items-center justify-center text-white transition-all cursor-pointer"
                      >
                        <span className="text-lg sm:text-2xl font-bold leading-none font-mono">
                          {digit}
                        </span>
                        {sub && (
                          <span className="text-[10px] text-white/60 tracking-wider mt-0.5">
                            {sub}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 2: FAVORITES */}
              {simPhoneTab === 'favorites' && (
                <div className="flex-1 flex flex-col gap-2.5 min-h-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-white/75">
                      Tap any favorite to call immediately via Bluetooth
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSimNewFavName('');
                        setSimNewFavNumber('');
                        setSimShowAddFav(true);
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white text-indigo-950 text-xs font-bold cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Favorite</span>
                    </button>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 flex-1 min-h-0 overflow-y-auto content-start">
                    {simFavoriteContacts.map((c) => (
                      <div
                        key={c.id}
                        className="rounded-xl bg-white/12 hover:bg-white/18 border border-white/15 p-3 flex items-center gap-3 transition-colors"
                      >
                        <button
                          type="button"
                          onClick={() => handleSimPlaceCall(c.number, c.name)}
                          className="flex items-center gap-2.5 flex-1 min-w-0 text-left cursor-pointer"
                        >
                          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-sm font-bold text-white shrink-0">
                            {getInitials(c.name)}
                          </div>
                          <div className="min-w-0">
                            <div className="text-sm font-bold text-white truncate">
                              {c.name}
                            </div>
                            <div className="text-xs text-white/70 font-mono truncate">
                              {formatSimPhone(c.number)}
                            </div>
                          </div>
                        </button>
                        <button
                          type="button"
                          title="Remove from Favorites"
                          onClick={() => handleSimToggleFavorite(c.name, c.number)}
                          className="p-1.5 text-amber-300 hover:text-white cursor-pointer shrink-0"
                        >
                          <Star className="w-4 h-4 fill-current" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 3: PHONEBOOK */}
              {simPhoneTab === 'contacts' && (
                <div className="flex-1 flex flex-col gap-2.5 min-h-0">
                  <div className="flex items-center gap-2">
                    <div className="relative flex-1">
                      <Search className="w-4 h-4 text-white/55 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={simContactSearch}
                        onChange={(e) => setSimContactSearch(e.target.value)}
                        placeholder="Search name or phone number..."
                        className="w-full h-9 pl-9 pr-3 rounded-lg bg-white/12 border border-white/15 text-xs sm:text-sm text-white placeholder:text-white/50 outline-none"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSimNewFavName('');
                        setSimNewFavNumber('');
                        setSimShowAddFav(true);
                      }}
                      className="inline-flex items-center gap-1 h-9 px-3 rounded-lg bg-white/12 hover:bg-white/20 border border-white/15 text-white text-xs font-bold cursor-pointer whitespace-nowrap"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Contact</span>
                    </button>
                  </div>
                  <div className="flex-1 min-h-0 overflow-y-auto space-y-1.5 pr-1">
                    {simFilteredContacts.map((c) => (
                      <div
                        key={c.id}
                        className="rounded-xl bg-white/10 hover:bg-white/16 border border-white/12 px-3 py-2 flex items-center gap-3"
                      >
                        <button
                          type="button"
                          onClick={() => handleSimPlaceCall(c.number, c.name)}
                          className="flex items-center gap-3 flex-1 min-w-0 text-left cursor-pointer"
                        >
                          <div className="w-9 h-9 rounded-full bg-white/18 flex items-center justify-center text-xs font-bold text-white shrink-0">
                            {getInitials(c.name)}
                          </div>
                          <div className="min-w-0">
                            <div className="text-sm font-bold text-white truncate">
                              {c.name}
                            </div>
                            <div className="text-xs text-white/70 font-mono">
                              {formatSimPhone(c.number)}
                            </div>
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSimToggleFavorite(c.name, c.number)}
                          className={`p-1.5 cursor-pointer ${
                            c.favorite ? 'text-amber-300' : 'text-white/45 hover:text-white'
                          }`}
                        >
                          <Star className={`w-4 h-4 ${c.favorite ? 'fill-current' : ''}`} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSimPlaceCall(c.number, c.name)}
                          className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-white text-xs font-bold cursor-pointer"
                        >
                          Call
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: RECENTS */}
              {simPhoneTab === 'recents' && (
                <div className="flex-1 min-h-0 overflow-y-auto space-y-1.5 pr-1">
                  {simRecents.map((r) => {
                    const isFav = simContacts.some(
                      (c) =>
                        c.favorite &&
                        c.number.replace(/\D/g, '') === r.number.replace(/\D/g, '')
                    );
                    return (
                      <div
                        key={r.id}
                        className="rounded-xl bg-white/10 hover:bg-white/16 border border-white/12 px-3 py-2 flex items-center gap-3"
                      >
                        <button
                          type="button"
                          onClick={() => handleSimPlaceCall(r.number, r.name || undefined)}
                          className="flex items-center gap-3 flex-1 min-w-0 text-left cursor-pointer"
                        >
                          <div className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                            {r.type === 'incoming' ? (
                              <PhoneIncoming className="w-4 h-4 text-sky-300" />
                            ) : r.type === 'missed' ? (
                              <PhoneMissed className="w-4 h-4 text-rose-300" />
                            ) : (
                              <PhoneOutgoing className="w-4 h-4 text-emerald-300" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <div className="text-sm font-bold text-white truncate">
                              {r.name || formatSimPhone(r.number)}
                            </div>
                            <div className="text-xs text-white/70 truncate">
                              {r.type === 'incoming'
                                ? 'Incoming'
                                : r.type === 'missed'
                                ? 'Missed'
                                : 'Outgoing'}
                              {r.name ? ` · ${formatSimPhone(r.number)}` : ''} · {r.timeLabel}
                            </div>
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleSimToggleFavorite(
                              r.name || formatSimPhone(r.number),
                              r.number
                            )
                          }
                          className={`p-1.5 cursor-pointer ${
                            isFav ? 'text-amber-300' : 'text-white/45 hover:text-white'
                          }`}
                        >
                          <Star className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSimPlaceCall(r.number, r.name || undefined)}
                          className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-white text-xs font-bold cursor-pointer"
                        >
                          Call
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Interactive Bluetooth Connection App Overlay inside 1280x720 Preview */}
          {simBtAppOpen && (
            <div
              style={{ backgroundColor: `${palette.background}F2` }}
              className="absolute inset-0 z-20 p-5 flex flex-col gap-4 backdrop-blur-md"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-white">
                  <Bluetooth className="w-4 h-4 text-sky-300" />
                  <span className="text-sm font-bold font-display">
                    Bluetooth Connection (com.hcn.bluetooth)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSimBtAppOpen(false)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white text-indigo-950 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Close</span>
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1 min-h-0">
                <div
                  style={{
                    backgroundColor: `${palette.cardBg}70`,
                    borderColor: `${palette.border}55`,
                  }}
                  className="rounded-xl border p-4 flex flex-col justify-between"
                >
                  <div className="space-y-1">
                    <div className="text-[11px] font-mono text-white/70">
                      HEAD UNIT BLUETOOTH
                    </div>
                    <div className="text-base font-bold text-white">
                      ZA001-FordFusion
                    </div>
                    <div className="text-xs text-white/80">
                      PIN: 0000 · Hands-Free (HFP) &amp; Audio (A2DP)
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-white/15">
                    <span className="text-xs text-white/90">
                      {simBtConnectedDevice
                        ? `Connected to ${simBtConnectedDevice}`
                        : 'No device connected'}
                    </span>
                    {simBtConnectedDevice && (
                      <button
                        type="button"
                        onClick={() => setSimBtConnectedDevice(null)}
                        className="px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-medium text-white cursor-pointer"
                      >
                        Disconnect
                      </button>
                    )}
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: `${palette.cardBg}70`,
                    borderColor: `${palette.border}55`,
                  }}
                  className="rounded-xl border p-4 flex flex-col gap-2 overflow-y-auto"
                >
                  <div className="text-[11px] font-mono text-white/70">
                    PAIRED DEVICES
                  </div>
                  {['My Phone', 'Passenger Phone'].map((device) => {
                    const isConn = simBtConnectedDevice === device;
                    return (
                      <button
                        key={device}
                        type="button"
                        onClick={() =>
                          setSimBtConnectedDevice(isConn ? null : device)
                        }
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg border text-left transition-colors cursor-pointer ${
                          isConn
                            ? 'bg-white/20 border-white/50 text-white'
                            : 'bg-white/5 border-white/15 text-white/80 hover:bg-white/10'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <Smartphone className="w-4 h-4" />
                          <span className="text-xs font-medium">{device}</span>
                        </div>
                        <span className="text-[11px] font-mono">
                          {isConn ? 'Connected' : 'Connect'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Interactive Launcher Settings Overlay inside 1280x720 Preview */}
          {simSettingsOpen && (
            <div
              style={{ backgroundColor: `${palette.background}F4` }}
              className="absolute inset-0 z-20 p-4 sm:p-5 flex flex-col gap-3 backdrop-blur-md"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-white">
                  <Settings className="w-5 h-5 text-sky-300" />
                  <span className="text-lg font-bold font-display">
                    Launcher Settings
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSimSettingsOpen(false)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-bold bg-white text-indigo-950 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                  <span>Close</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1 min-h-0">
                <div
                  style={{
                    backgroundColor: `${palette.cardBg}70`,
                    borderColor: `${palette.border}55`,
                  }}
                  className="rounded-xl border p-3.5 flex flex-col justify-between gap-2 overflow-y-auto"
                >
                  <div className="space-y-1">
                    <div className="text-xs sm:text-sm font-mono font-semibold text-white/85">
                      SPEEDOMETER UNITS
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {(['KMH', 'MPH'] as const).map((unit) => (
                        <button
                          key={unit}
                          type="button"
                          onClick={() =>
                            setLauncherCfg((prev) => ({
                              ...prev,
                              speedUnit: unit,
                            }))
                          }
                          className={`py-2 rounded-lg text-sm font-bold transition-colors cursor-pointer ${
                            launcherCfg.speedUnit === unit
                              ? 'bg-white text-indigo-950'
                              : 'bg-white/10 text-white/90 hover:bg-white/20'
                          }`}
                        >
                          {unit === 'KMH' ? 'km/h' : 'mph'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="text-xs sm:text-sm font-mono font-semibold text-white/85">
                      HOME LAYOUT
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setLauncherCfg((prev) => ({
                            ...prev,
                            homeLayout: 'classic',
                          }))
                        }
                        className={`py-2 px-2 rounded-lg text-sm font-bold transition-colors cursor-pointer ${
                          launcherCfg.homeLayout !== 'center-speed'
                            ? 'bg-white text-indigo-950'
                            : 'bg-white/10 text-white/90 hover:bg-white/20'
                        }`}
                      >
                        Classic
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setLauncherCfg((prev) => ({
                            ...prev,
                            homeLayout: 'center-speed',
                          }))
                        }
                        className={`py-2 px-2 rounded-lg text-sm font-bold transition-colors cursor-pointer ${
                          launcherCfg.homeLayout === 'center-speed'
                            ? 'bg-white text-indigo-950'
                            : 'bg-white/10 text-white/90 hover:bg-white/20'
                        }`}
                      >
                        Center Speed
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="text-xs sm:text-sm font-mono font-semibold text-white/85">
                      SPEED CARD VIEW
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setLauncherCfg((prev) => ({
                            ...prev,
                            leftCardMode: 'speedometer-road',
                          }))
                        }
                        className={`py-2 px-2 rounded-lg text-sm font-bold transition-colors cursor-pointer ${
                          launcherCfg.leftCardMode === 'speedometer-road'
                            ? 'bg-white text-indigo-950'
                            : 'bg-white/10 text-white/90 hover:bg-white/20'
                        }`}
                      >
                        Car &amp; Speed
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setLauncherCfg((prev) => ({
                            ...prev,
                            leftCardMode: 'comaps-map',
                          }))
                        }
                        className={`py-2 px-2 rounded-lg text-sm font-bold transition-colors cursor-pointer ${
                          launcherCfg.leftCardMode === 'comaps-map'
                            ? 'bg-white text-indigo-950'
                            : 'bg-white/10 text-white/90 hover:bg-white/20'
                        }`}
                      >
                        CoMaps PiP
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="text-xs sm:text-sm font-mono font-semibold text-white/85">
                      CAR GRAPHIC
                    </div>
                    <div className="grid grid-cols-4 gap-1.5">
                      {(
                        [
                          { id: 'generic', label: 'Car' },
                          { id: 'truck', label: 'Truck' },
                          { id: 'suv', label: 'SUV' },
                          { id: 'fusion', label: 'Fusion' },
                        ] as const
                      ).map((car) => (
                        <button
                          key={car.id}
                          type="button"
                          onClick={() =>
                            setLauncherCfg((prev) => ({
                              ...prev,
                              carGraphic: car.id,
                            }))
                          }
                          className={`py-2 px-1.5 rounded-lg text-sm font-bold transition-colors cursor-pointer ${
                            (launcherCfg.carGraphic || 'generic') === car.id
                              ? 'bg-white text-indigo-950'
                              : 'bg-white/10 text-white/90 hover:bg-white/20'
                          }`}
                        >
                          {car.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs sm:text-sm font-mono font-semibold text-white/85">
                      <span>VEHICLE COLOUR</span>
                      <span className="font-sans text-[11px] sm:text-xs font-semibold text-white/75">
                        {activeCarColorPreset.name}
                      </span>
                    </div>
                    <div className="grid grid-cols-9 gap-1 items-center py-0.5">
                      {CAR_COLOR_PRESETS.map((swatch) => {
                        const isSelected = activeCarColorPreset.id === swatch.id;
                        return (
                          <button
                            key={swatch.id}
                            type="button"
                            title={swatch.name}
                            aria-label={`Vehicle colour ${swatch.name}`}
                            onClick={() =>
                              setLauncherCfg((prev) => ({
                                ...prev,
                                carColor: swatch.id,
                              }))
                            }
                            style={{
                              background:
                                swatch.id === 'default'
                                  ? 'linear-gradient(135deg, #E2E8F0 0%, #1E5EFF 100%)'
                                  : swatch.hex,
                            }}
                            className={`mx-auto w-6 h-6 sm:w-7 sm:h-7 rounded-full transition-transform cursor-pointer ${
                              isSelected
                                ? 'ring-2 ring-white ring-offset-1 ring-offset-indigo-950 scale-110'
                                : 'border border-white/40 hover:scale-105'
                            }`}
                          />
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="text-xs sm:text-sm font-mono font-semibold text-white/85">
                      BOTTOM DOCK ICONS
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSimSettingsOpen(false);
                        setSimIconPickerSlot(0);
                      }}
                      className="w-full py-2 px-3 rounded-lg bg-white/15 hover:bg-white/25 text-white font-bold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <LayoutGrid className="w-4 h-4" />
                      <span>Change Dock Icons (Material Icons)</span>
                    </button>
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: `${palette.cardBg}70`,
                    borderColor: `${palette.border}55`,
                  }}
                  className="rounded-xl border p-3.5 flex flex-col justify-between gap-2 overflow-y-auto"
                >
                  <div className="text-xs sm:text-sm font-mono font-semibold text-white/85">
                    COLOR THEME
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {STOCK_THEME_PRESETS.slice(0, 4).map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => handleSelectThemePreset(preset.id)}
                        className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                          launcherCfg.themeId === preset.id
                            ? 'bg-white/25 border-white/60 text-white'
                            : 'bg-white/8 border-white/15 text-white/90 hover:bg-white/15'
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-full shrink-0 border border-white/40"
                          style={{ backgroundColor: preset.palette.accent }}
                        />
                        <span className="text-sm font-semibold leading-tight line-clamp-2">
                          {preset.name}
                        </span>
                      </button>
                    ))}
                  </div>
                  <div className="pt-2 border-t border-white/15 space-y-2">
                    <div className="flex items-center justify-between text-xs sm:text-sm font-mono font-semibold text-white/85">
                      <span>GITHUB OTA UPDATE</span>
                      <span>v1.0.0</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        if (simUpdateStatus === 'idle' || simUpdateStatus === 'ready') {
                          setSimUpdateStatus('checking');
                          setTimeout(() => setSimUpdateStatus('available'), 600);
                        } else if (simUpdateStatus === 'available') {
                          setSimUpdateStatus('downloading');
                          setTimeout(() => setSimUpdateStatus('ready'), 800);
                        }
                      }}
                      className="w-full py-2.5 px-3 rounded-lg bg-white text-indigo-950 font-bold text-sm hover:bg-white/90 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                      <span>
                        {simUpdateStatus === 'idle' && 'Check GitHub for Update'}
                        {simUpdateStatus === 'checking' && 'Checking GitHub Releases...'}
                        {simUpdateStatus === 'available' && 'Update v1.0.2 Found — Download & Install'}
                        {simUpdateStatus === 'downloading' && 'Downloading APK (100%)...'}
                        {simUpdateStatus === 'ready' && 'Installer Ready — Tap to Check Again'}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Interactive Material Icon Picker Overlay inside 1280x720 Preview */}
          {simIconPickerSlot !== null && (
            <div
              style={{ backgroundColor: `${palette.background}F4` }}
              className="absolute inset-0 z-20 p-4 sm:p-5 flex flex-col gap-3 backdrop-blur-md"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-white">
                  <LayoutGrid className="w-4 h-4 text-sky-300" />
                  <span className="text-sm font-bold font-display">
                    Material Icons — Dock Slot #{simIconPickerSlot + 1}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSimIconPickerSlot(null)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white text-indigo-950 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Done</span>
                </button>
              </div>

              {/* Slot Selector Strip */}
              <div className="grid grid-cols-7 gap-1.5">
                {launcherCfg.dockSlots.map((slot) => (
                  <button
                    key={slot.slotIndex}
                    type="button"
                    onClick={() => setSimIconPickerSlot(slot.slotIndex)}
                    className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-lg border transition-colors cursor-pointer ${
                      simIconPickerSlot === slot.slotIndex
                        ? 'bg-white text-indigo-950 border-white font-bold'
                        : 'bg-white/10 text-white/85 border-white/15 hover:bg-white/20'
                    }`}
                  >
                    {renderDockIcon(slot.iconKey, 'w-5 h-5')}
                    <span className="text-[10px] font-mono">#{slot.slotIndex + 1}</span>
                  </button>
                ))}
              </div>

              {/* Material Icons Grid */}
              <div className="grid grid-cols-6 sm:grid-cols-8 gap-1.5 flex-1 overflow-y-auto min-h-0 pr-0.5">
                {MATERIAL_DOCK_ICONS.map((icon) => {
                  const activeKey = launcherCfg.dockSlots[simIconPickerSlot]?.iconKey;
                  const isSelected = activeKey === icon.key;
                  return (
                    <button
                      key={icon.key}
                      type="button"
                      onClick={() => handleDockIconChange(simIconPickerSlot, icon.key)}
                      className={`flex flex-col items-center justify-center gap-1 p-1.5 rounded-lg border transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-white text-indigo-950 border-white font-bold'
                          : 'bg-white/10 text-white border-white/15 hover:bg-white/20'
                      }`}
                    >
                      {renderDockIcon(icon.key, 'w-5 h-5 sm:w-6 sm:h-6')}
                      <span className="text-[9px] sm:text-[10px] truncate max-w-full">
                        {icon.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Dedicated 7-Slot Bottom Dock Apps & Icons Customizer */}
      <div className="border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white font-display">
              Customize Your 7 Bottom Dock Icons
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Pre-configured with 7 default icons (Navigation, BT, Apps, Settings, Radio, Music, Video). Change any slot here—or long-press any icon directly on your head unit later.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setLauncherCfg((prev) => ({
                ...prev,
                dockSlots: DEFAULT_DOCK_SLOTS,
              }))
            }
            className="text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white underline cursor-pointer self-start sm:self-auto"
          >
            Reset Stock 7 Icons
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-2.5">
          {launcherCfg.dockSlots.map((slot) => (
            <div
              key={slot.slotIndex}
              className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono font-semibold text-slate-500 dark:text-slate-400">
                  #{slot.slotIndex + 1}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setStudioIconPickerSlot((curr) =>
                      curr === slot.slotIndex ? null : slot.slotIndex
                    )
                  }
                  title="Pick a Material Icon for this dock slot"
                  style={{
                    backgroundColor: palette.dockBg,
                    borderColor:
                      studioIconPickerSlot === slot.slotIndex
                        ? palette.accent
                        : `${palette.border}66`,
                    color: palette.textPrimary,
                  }}
                  className="w-9 h-9 rounded-lg border flex items-center justify-center hover:brightness-125 transition-all cursor-pointer"
                >
                  {renderDockIcon(slot.iconKey, 'w-5 h-5')}
                </button>
              </div>

              <div className="space-y-1">
                <label
                  htmlFor={`dock-preset-${slot.slotIndex}`}
                  className="block text-[10px] font-medium text-slate-600 dark:text-slate-400"
                >
                  App
                </label>
                <select
                  id={`dock-preset-${slot.slotIndex}`}
                  value={slot.presetId}
                  onChange={(e) =>
                    handleDockPresetChange(slot.slotIndex, e.target.value)
                  }
                  className="w-full px-1.5 py-1 text-[11px] rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 focus:border-sky-500 focus:outline-none"
                >
                  {DOCK_APP_PRESETS.map((preset) => (
                    <option key={preset.id} value={preset.id}>
                      {preset.label}
                    </option>
                  ))}
                </select>
              </div>

              {slot.actionType !== 'drawer' &&
                slot.actionType !== 'launcher-settings' &&
                slot.actionType !== 'phone' &&
                slot.actionType !== 'bt-music' && (
                <div className="space-y-1">
                  <label
                    htmlFor={`dock-pkg-${slot.slotIndex}`}
                    className="block text-[10px] font-medium text-slate-600 dark:text-slate-400"
                  >
                    Package
                  </label>
                  <input
                    id={`dock-pkg-${slot.slotIndex}`}
                    type="text"
                    value={slot.packageName}
                    onChange={(e) =>
                      handleDockCustomPackageChange(
                        slot.slotIndex,
                        e.target.value
                      )
                    }
                    className="w-full px-1.5 py-1 text-[10px] font-mono rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 focus:border-sky-500 focus:outline-none"
                  />
                </div>
              )}

              <div className="space-y-1">
                <span className="block text-[10px] font-medium text-slate-600 dark:text-slate-400">
                  Material Icon
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setStudioIconPickerSlot((curr) =>
                      curr === slot.slotIndex ? null : slot.slotIndex
                    )
                  }
                  className={`w-full px-2 py-1 text-[11px] rounded-md border flex items-center justify-between gap-1.5 transition-colors cursor-pointer ${
                    studioIconPickerSlot === slot.slotIndex
                      ? 'bg-sky-500/15 border-sky-500 text-sky-600 dark:text-sky-300 font-semibold'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <span className="truncate">
                    {MATERIAL_DOCK_ICONS.find((m) => m.key === slot.iconKey)?.label ||
                      'Icon'}
                  </span>
                  {renderDockIcon(slot.iconKey, 'w-3.5 h-3.5 shrink-0')}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Visual Material Icons Picker Drawer for the Selected Dock Slot */}
        {studioIconPickerSlot !== null && (
          <div className="p-3.5 rounded-xl border border-sky-500/40 bg-slate-50 dark:bg-slate-950/80 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-bold text-slate-900 dark:text-white">
                Choose Material Icon for Dock Slot #{studioIconPickerSlot + 1}
              </div>
              <button
                type="button"
                onClick={() => setStudioIconPickerSlot(null)}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>Close</span>
              </button>
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-12 gap-2">
              {MATERIAL_DOCK_ICONS.map((icon) => {
                const isSelected =
                  launcherCfg.dockSlots[studioIconPickerSlot]?.iconKey === icon.key;
                return (
                  <button
                    key={icon.key}
                    type="button"
                    onClick={() => {
                      handleDockIconChange(studioIconPickerSlot, icon.key);
                      setStudioIconPickerSlot(null);
                    }}
                    className={`flex flex-col items-center justify-center gap-1 p-2 rounded-lg border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-sky-500 text-slate-950 border-sky-400 font-semibold'
                        : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-sky-400'
                    }`}
                  >
                    {renderDockIcon(icon.key, 'w-5 h-5')}
                    <span className="text-[10px] truncate max-w-full">
                      {icon.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Customizer Controls Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 p-5 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white font-display">
            1. Stock Color Scheme & Display Options
          </h3>

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Color Theme Presets
              </label>
              <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                Exported to res/values/colors.xml
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {STOCK_THEME_PRESETS.map((preset) => {
                const isActive = launcherCfg.themeId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectThemePreset(preset.id)}
                    className={`p-2 rounded-lg border text-left transition-colors cursor-pointer space-y-1.5 ${
                      isActive
                        ? 'border-sky-500 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white'
                        : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-1">
                      <span
                        className="w-3.5 h-3.5 rounded-sm border border-slate-600/40"
                        style={{ backgroundColor: preset.palette.background }}
                      />
                      <span
                        className="w-3.5 h-3.5 rounded-sm border border-slate-600/40"
                        style={{ backgroundColor: preset.palette.cardBg }}
                      />
                      <span
                        className="w-3.5 h-3.5 rounded-sm border border-slate-600/40"
                        style={{ backgroundColor: preset.palette.accent }}
                      />
                    </div>
                    <div className="text-[11px] font-semibold leading-tight truncate">
                      {preset.name}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Fine-Tune / Match Custom Stock Colors */}
            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
                  <Palette className="w-3.5 h-3.5 text-sky-400" />
                  <span>Fine-Tune or Sample Any Photo</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <label className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold rounded-md bg-sky-500 hover:bg-sky-400 text-slate-950 transition-colors cursor-pointer whitespace-nowrap">
                    <ImagePlus className="w-3.5 h-3.5" />
                    <span>Upload Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleStockScreenshotUpload}
                      className="sr-only"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowColorsXmlInput((v) => !v)}
                    className="px-2.5 py-1 text-[11px] font-medium rounded-md border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Paste colors.xml
                  </button>
                </div>
              </div>

              {showColorsXmlInput && (
                <div className="space-y-2">
                  <textarea
                    rows={3}
                    value={colorsXmlPaste}
                    onChange={(e) => setColorsXmlPaste(e.target.value)}
                    placeholder='Paste <color name="...">#27337A</color> lines from your stock Launcher3 APK...'
                    className="w-full p-2 text-[11px] font-mono rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:border-sky-500 focus:outline-none"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowColorsXmlInput(false)}
                      className="px-2.5 py-1 text-[11px] text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleApplyColorsXml}
                      className="px-3 py-1 text-[11px] font-semibold rounded-md bg-sky-500 hover:bg-sky-400 text-slate-950 cursor-pointer"
                    >
                      Apply XML Colors
                    </button>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-5 gap-2">
                {(
                  [
                    { key: 'background', label: 'BG' },
                    { key: 'dockBg', label: 'Dock' },
                    { key: 'cardBg', label: 'Glass' },
                    { key: 'surfaceAlt', label: 'Glow' },
                    { key: 'accent', label: 'Accent' },
                  ] as const
                ).map((item) => (
                  <label
                    key={item.key}
                    className="flex flex-col items-center gap-1 cursor-pointer"
                  >
                    <input
                      type="color"
                      value={palette[item.key]}
                      onChange={(e) =>
                        handleCustomColorChange(item.key, e.target.value)
                      }
                      className="w-full h-7 rounded cursor-pointer border border-slate-300 dark:border-slate-700 bg-transparent p-0.5"
                    />
                    <span className="text-[10px] font-mono text-slate-600 dark:text-slate-400">
                      {item.label}
                    </span>
                  </label>
                ))}
              </div>

              {colorMatchStatus && (
                <div className="text-[11px] font-mono text-sky-600 dark:text-sky-400">
                  {colorMatchStatus}
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Speedometer Unit
              </label>
              <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 dark:bg-slate-950 rounded-lg border border-slate-200 dark:border-slate-800">
                {(['KMH', 'MPH'] as const).map((unit) => (
                  <button
                    key={unit}
                    type="button"
                    onClick={() =>
                      setLauncherCfg((prev) => ({ ...prev, speedUnit: unit }))
                    }
                    className={`py-1.5 text-xs font-mono font-semibold rounded-md cursor-pointer ${
                      launcherCfg.speedUnit === unit
                        ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-sky-400'
                        : 'text-slate-500'
                    }`}
                  >
                    {unit === 'KMH' ? 'km/h' : 'mph'}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Car Graphic
              </label>
              <div className="grid grid-cols-4 gap-1 p-1 bg-slate-100 dark:bg-slate-950 rounded-lg border border-slate-200 dark:border-slate-800">
                {(
                  [
                    { id: 'generic', label: 'Car' },
                    { id: 'truck', label: 'Truck' },
                    { id: 'suv', label: 'SUV' },
                    { id: 'fusion', label: 'Fusion' },
                  ] as const
                ).map((car) => (
                  <button
                    key={car.id}
                    type="button"
                    onClick={() =>
                      setLauncherCfg((prev) => ({ ...prev, carGraphic: car.id }))
                    }
                    className={`py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
                      (launcherCfg.carGraphic || 'generic') === car.id
                        ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-sky-400'
                        : 'text-slate-500'
                    }`}
                  >
                    {car.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Vehicle Colour
                </label>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {activeCarColorPreset.name}
                </span>
              </div>
              <div className="grid grid-cols-9 gap-1.5 p-1.5 bg-slate-100 dark:bg-slate-950 rounded-lg border border-slate-200 dark:border-slate-800">
                {CAR_COLOR_PRESETS.map((swatch) => {
                  const isSelected = activeCarColorPreset.id === swatch.id;
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      title={swatch.name}
                      aria-label={`Default vehicle colour ${swatch.name}`}
                      onClick={() =>
                        setLauncherCfg((prev) => ({
                          ...prev,
                          carColor: swatch.id,
                        }))
                      }
                      style={{
                        background:
                          swatch.id === 'default'
                            ? 'linear-gradient(135deg, #E2E8F0 0%, #1E5EFF 100%)'
                            : swatch.hex,
                      }}
                      className={`mx-auto w-6 h-6 rounded-full transition-transform cursor-pointer ${
                        isSelected
                          ? 'ring-2 ring-sky-500 dark:ring-white ring-offset-2 ring-offset-slate-100 dark:ring-offset-slate-950 scale-110'
                          : 'border border-slate-400/50 hover:scale-105'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 p-5 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white font-display">
            2. App Hooks & Cloud Build Options
          </h3>

          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Installed CoMaps Package Flavor
            </label>
            <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 dark:bg-slate-950 rounded-lg border border-slate-200 dark:border-slate-800">
              {(
                [
                  {
                    id: 'app.comaps.google',
                    label: 'Play Store (app.comaps.google)',
                  },
                  {
                    id: 'app.comaps.fdroid',
                    label: 'F-Droid (app.comaps.fdroid)',
                  },
                ] as const
              ).map((pkg) => (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() =>
                    setLauncherCfg((prev) => ({
                      ...prev,
                      comapsPackage: pkg.id,
                      dockSlots: prev.dockSlots.map((s) =>
                        s.actionType === 'comaps'
                          ? { ...s, packageName: pkg.id }
                          : s
                      ),
                    }))
                  }
                  className={`px-2.5 py-1.5 text-xs font-mono rounded-md truncate cursor-pointer ${
                    launcherCfg.comapsPackage === pkg.id
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-sky-400'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {pkg.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2 pt-1">
            <label className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={launcherCfg.enableAlbumArtLookup}
                onChange={(e) =>
                  setLauncherCfg((prev) => ({
                    ...prev,
                    enableAlbumArtLookup: e.target.checked,
                  }))
                }
                className="rounded border-slate-300 dark:border-slate-700 text-sky-500"
              />
              <span>
                Auto-fetch & cache Bluetooth album art inside the right Music card
              </span>
            </label>

            <label className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={launcherCfg.includeHcnReceptionPermission}
                onChange={(e) =>
                  setLauncherCfg((prev) => ({
                    ...prev,
                    includeHcnReceptionPermission: e.target.checked,
                  }))
                }
                className="rounded border-slate-300 dark:border-slate-700 text-sky-500"
              />
              <span>
                Declare `media.permission.ACCESS_RECEPTION_SERVICE` in manifest
              </span>
            </label>
          </div>

          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-1.5">
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              One-Time ADB Command for Left-Card CoMaps PiP Window:
            </div>
            <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between gap-2">
              <code className="text-xs font-mono text-emerald-400 break-all">
                {freeformCmd}
              </code>
              <button
                type="button"
                onClick={() => handleCopy(freeformCmd, 'launcher-freeform-cmd')}
                className="px-2.5 py-1 text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 rounded whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedId === 'launcher-freeform-cmd' ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Generated Android Studio + GitHub Actions Project File Inspector */}
      <div className="border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono">
              <span>{projectFiles.length} Generated Files</span>
              <span aria-hidden="true">·</span>
              <span>Stock 3-Column Glass Layout + 7-Icon Dock + Long-Press Picker</span>
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white font-display mt-0.5">
              Generated Android Project Source Inspector
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                handleCopy(
                  typeof selectedFile.content === 'string'
                    ? selectedFile.content
                    : '',
                  `file-${selectedFile.path}`
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedId === `file-${selectedFile.path}` ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Copied File</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Current File</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleDownloadProjectZip}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Full ZIP</span>
            </button>
          </div>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {projectFiles.map((file) => {
            const shortName = file.path.split('/').pop() || file.path;
            const isActive = selectedFile.path === file.path;
            return (
              <button
                key={file.path}
                type="button"
                onClick={() => setSelectedFilePath(file.path)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-slate-900 dark:bg-slate-800 text-amber-400 border-amber-500'
                    : 'bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <FileCode2 className="w-3.5 h-3.5 shrink-0" />
                <span>{shortName}</span>
              </button>
            );
          })}
        </div>

        <div className="space-y-1.5">
          <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
            {selectedFile.path}
          </div>
          <pre className="p-4 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300 overflow-x-auto leading-relaxed max-h-96">
            {typeof selectedFile.content === 'string'
              ? selectedFile.content
              : '[Binary drawable asset]'}
          </pre>
        </div>
      </div>
    </div>
  );
}
