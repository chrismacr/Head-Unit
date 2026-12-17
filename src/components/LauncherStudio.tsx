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
} from 'lucide-react';
import {
  LauncherProjectConfig,
  LauncherPalette,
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
import fusionCarRoadImg from '../assets/images/ford_fusion_2008_highway_1797364889512.jpg';
import icLauncherPng from '../assets/images/ic_launcher.png';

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
    title: 'Hyperventilating',
    artist: 'Voyager',
    coverFrom: '#1D4ED8',
    coverTo: '#9333EA',
    monogram: 'VOY',
  },
  {
    title: 'Midnight City',
    artist: 'M83',
    coverFrom: '#312E81',
    coverTo: '#DB2777',
    monogram: 'M83',
  },
  {
    title: 'Nightcall',
    artist: 'Kavinsky',
    coverFrom: '#7F1D1D',
    coverTo: '#EA580C',
    monogram: 'KAV',
  },
];

const DEMO_STATIONS = [
  { freq: '94.9', rds: 'WILD 94.9' },
  { freq: '98.5', rds: 'KUFX FOX' },
  { freq: '102.1', rds: 'KDFC FM' },
  { freq: '106.1', rds: 'KMEL FM' },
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
}: {
  isPlaying: boolean;
  isRadio: boolean;
  accentColor: string;
  burstSeed: number;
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

  return (
    <div
      aria-hidden="true"
      className="relative z-10 h-7 sm:h-9 px-2 my-0.5 flex items-end justify-center gap-1 sm:gap-1.5 pointer-events-none"
    >
      {levels.map((lvl, idx) => (
        <div
          key={idx}
          style={{
            height: `${Math.round(lvl * 100)}%`,
            background: `linear-gradient(to top, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.92) 68%, ${accentColor} 100%)`,
            opacity: isPlaying ? 0.92 : 0.45,
          }}
          className="flex-1 max-w-[10px] rounded-full transition-opacity duration-300"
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
  const [simPinTarget, setSimPinTarget] = useState<{
    presetId: string;
    label: string;
    packageName: string;
    iconKey: DockIconKey;
    actionType: 'app' | 'comaps' | 'drawer' | 'launcher-settings';
  } | null>(null);
  const [simBtAppOpen, setSimBtAppOpen] = useState<boolean>(false);
  const [simSettingsOpen, setSimSettingsOpen] = useState<boolean>(false);
  const [simIconPickerSlot, setSimIconPickerSlot] = useState<number | null>(null);
  const [studioIconPickerSlot, setStudioIconPickerSlot] = useState<number | null>(null);
  const [simPage, setSimPage] = useState<0 | 1>(1);
  const [simSwipeOffset, setSimSwipeOffset] = useState<number>(0);
  const [simIsSwiping, setSimIsSwiping] = useState<boolean>(false);
  const swipeStartRef = React.useRef<{ x: number; y: number; active: boolean; moved: boolean }>({
    x: 0,
    y: 0,
    active: false,
    moved: false,
  });
  const justSwipedRef = React.useRef<boolean>(false);
  const [mediaSwipeOffset, setMediaSwipeOffset] = useState<number>(0);
  const mediaSwipeRef = React.useRef<{ x: number; y: number; active: boolean; moved: boolean }>({
    x: 0,
    y: 0,
    active: false,
    moved: false,
  });
  const mediaJustSwipedRef = React.useRef<boolean>(false);
  const [simUpdateStatus, setSimUpdateStatus] = useState<'idle' | 'checking' | 'available' | 'downloading' | 'ready'>('idle');
  const [simBtConnectedDevice, setSimBtConnectedDevice] = useState<string | null>('My Phone');
  const [simSpeed, setSimSpeed] = useState<number>(0);
  const [simObdConnected, setSimObdConnected] = useState<boolean>(true);
  const [simObdPreset, setSimObdPreset] = useState<0 | 1 | 2>(1);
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
        src: fusionCarRoadImg,
        path: 'app/src/main/res/drawable-nodpi/bg_car_fusion_road.jpg',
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

  const handleDockPreviewClick = (slotIndex: number) => {
    const slot = launcherCfg.dockSlots[slotIndex];
    if (!slot) return;
    if (slot.actionType === 'drawer') {
      setSimDrawerOpen((o) => !o);
      setSimPinTarget(null);
      return;
    }
    if (
      slot.actionType === 'launcher-settings' ||
      slot.packageName === '__LAUNCHER_SETTINGS__'
    ) {
      setSimDrawerOpen(false);
      setSimSettingsOpen(true);
      return;
    }
    if (slot.actionType === 'comaps') {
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
      setSimMediaSource('navradio');
      setSimPlaying(true);
      setSimStationIdx((i) => (i + 1) % DEMO_STATIONS.length);
      return;
    }
    if (slot.iconKey === 'bluetooth' || slot.iconKey === 'music') {
      setSimMediaSource('bluetooth');
      setSimPlaying(true);
      setSimTrackIdx((i) => (i + 1) % DEMO_TRACKS.length);
      return;
    }
  };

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
            <span>BT Album Art + CoMaps PiP</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white font-display">
            Stock-Style 1280×720 UIS8581A Car Launcher Builder
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300 max-w-2xl">
            Modeled directly after your head unit photo—cobalt-violet frosted glass cards, left speedometer/CoMaps hero panel, center clock + BT Connected slot, right media card with swipeable BT Music &amp; NavRadio+, 7 customizable bottom dock icons, and Launcher Options inside the App Drawer (pinnable to the bottom bar).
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
              Interactive 1280×720 Head Unit Preview (Stock Layout Match)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Swipe right on the screen to view live OBD-II gauges (Vgate vLinker), click the speedometer card, or test any bottom dock icon.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-950 rounded-lg border border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setSimPage(0)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  simPage === 0
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-sky-400'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                OBD Gauges
              </button>
              <button
                type="button"
                onClick={() => setSimPage(1)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  simPage === 1
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-sky-400'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Main Home
              </button>
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-950 rounded-lg border border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => {
                  setSimPage(1);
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
                  setSimPage(1);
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
                onClick={() => setSimPage(1)}
                className="opacity-85 hover:opacity-100 cursor-pointer"
              >
                <Undo2 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                aria-label="Home"
                onClick={() => setSimPage(1)}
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

          {/* Swipeable 2-Page Workspace: Page 0 (Left Shortcuts Page) | Page 1 (Main Home Page) */}
          <div
            onPointerDown={(e) => {
              swipeStartRef.current = {
                x: e.clientX,
                y: e.clientY,
                active: true,
                moved: false,
              };
            }}
            onPointerMove={(e) => {
              if (!swipeStartRef.current.active) return;
              const dx = e.clientX - swipeStartRef.current.x;
              const dy = e.clientY - swipeStartRef.current.y;
              if (!swipeStartRef.current.moved) {
                if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
                  swipeStartRef.current.moved = true;
                  setSimIsSwiping(true);
                } else {
                  return;
                }
              }
              const clamped =
                simPage === 1
                  ? Math.max(-40, Math.min(360, dx))
                  : Math.max(-360, Math.min(40, dx));
              setSimSwipeOffset(clamped);
            }}
            onPointerUp={(e) => {
              if (!swipeStartRef.current.active) return;
              const dx = e.clientX - swipeStartRef.current.x;
              const wasSwiping = swipeStartRef.current.moved;
              swipeStartRef.current.active = false;
              swipeStartRef.current.moved = false;
              setSimIsSwiping(false);
              setSimSwipeOffset(0);
              if (wasSwiping) {
                justSwipedRef.current = true;
                window.setTimeout(() => {
                  justSwipedRef.current = false;
                }, 0);
                if (simPage === 1 && dx > 55) {
                  setSimPage(0);
                } else if (simPage === 0 && dx < -55) {
                  setSimPage(1);
                }
              }
            }}
            onClickCapture={(e) => {
              if (justSwipedRef.current) {
                e.preventDefault();
                e.stopPropagation();
                justSwipedRef.current = false;
              }
            }}
            onPointerCancel={() => {
              swipeStartRef.current.active = false;
              swipeStartRef.current.moved = false;
              setSimIsSwiping(false);
              setSimSwipeOffset(0);
            }}
            className="relative z-10 flex-1 min-h-0 overflow-hidden touch-pan-y"
          >
            <div
              style={{
                transform: `translateX(calc(${-simPage * 50}% + ${simSwipeOffset}px))`,
              }}
              className={`w-[200%] h-full flex ${
                simIsSwiping ? '' : 'transition-transform duration-300 ease-out'
              }`}
            >
              {/* PAGE 0 (LEFT PAGE): Live OBD-II Gauges (Vgate vLinker / ELM327) */}
              <div className="w-1/2 h-full px-4 sm:px-5 pb-1.5 flex flex-col gap-2.5 sm:gap-3 min-h-0 min-w-0 shrink-0">
                <div className="flex items-center justify-between gap-2 shrink-0">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-xs sm:text-sm font-bold text-white font-display truncate">
                      OBD-II Live Gauges
                    </span>
                    <button
                      type="button"
                      onClick={() => setSimObdConnected((c) => !c)}
                      className={`inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold px-2.5 py-0.5 rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                        simObdConnected
                          ? 'bg-emerald-400/20 border-emerald-300/45 text-emerald-100'
                          : 'bg-white/10 border-white/20 text-white/75 hover:bg-white/20'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          simObdConnected ? 'bg-emerald-300' : 'bg-white/45'
                        }`}
                      />
                      <span>
                        {simObdConnected ? 'vLinker · Connected' : 'OBD · Tap to Connect'}
                      </span>
                    </button>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="hidden sm:inline-block text-[10px] sm:text-xs font-mono text-white/75 bg-white/10 px-2 py-0.5 rounded-md tabular-nums">
                      {launcherCfg.speedUnit === 'KMH'
                        ? `${simSpeed} km/h`
                        : `${Math.round(simSpeed * 0.621)} mph`}{' '}
                      · 1:13 PM
                    </span>
                    <button
                      type="button"
                      onClick={() => setSimPage(1)}
                      className="px-2.5 py-1 rounded-lg bg-white/12 hover:bg-white/22 border border-white/20 text-[11px] sm:text-xs font-semibold text-white transition-colors cursor-pointer"
                    >
                      Main Home ›
                    </button>
                  </div>
                </div>

                {(() => {
                  const presets = [
                    { rpm: 760, coolantC: 88, volts: 14.1, load: 18, intakeC: 31, throttle: 12 },
                    { rpm: 2350, coolantC: 91, volts: 14.3, load: 42, intakeC: 27, throttle: 29 },
                    { rpm: 4850, coolantC: 96, volts: 14.2, load: 81, intakeC: 34, throttle: 76 },
                  ];
                  const cur = presets[simObdPreset];
                  const isMph = launcherCfg.speedUnit === 'MPH';
                  const toDisplayTemp = (c: number) =>
                    isMph ? Math.round((c * 9) / 5 + 32) : c;
                  const tempUnit = isMph ? '°F' : '°C';

                  const gauges = [
                    {
                      label: 'ENGINE RPM',
                      value: simObdConnected ? cur.rpm.toLocaleString() : '--',
                      unit: 'RPM',
                      pct: simObdConnected ? Math.min(100, Math.round((cur.rpm / 7000) * 100)) : 0,
                      status: !simObdConnected
                        ? 'Waiting for adapter'
                        : cur.rpm > 5500
                          ? 'High RPM'
                          : cur.rpm < 1000
                            ? 'Idle'
                            : 'Cruising',
                      barColor: cur.rpm > 5500 ? '#FB7185' : palette.accent,
                    },
                    {
                      label: 'COOLANT TEMP',
                      value: simObdConnected ? `${toDisplayTemp(cur.coolantC)}` : '--',
                      unit: tempUnit,
                      pct: simObdConnected
                        ? Math.min(100, Math.max(8, Math.round(((cur.coolantC - 40) / 80) * 100)))
                        : 0,
                      status: !simObdConnected
                        ? 'Waiting for adapter'
                        : cur.coolantC >= 105
                          ? 'Running Hot'
                          : cur.coolantC < 65
                            ? 'Warming Up'
                            : 'Normal Temp',
                      barColor: cur.coolantC >= 105 ? '#FB7185' : '#34D399',
                    },
                    {
                      label: 'BATTERY',
                      value: simObdConnected ? cur.volts.toFixed(1) : '--',
                      unit: 'V',
                      pct: simObdConnected
                        ? Math.min(100, Math.max(10, Math.round(((cur.volts - 11) / 4.5) * 100)))
                        : 0,
                      status: !simObdConnected
                        ? 'Waiting for adapter'
                        : cur.volts < 12.2
                          ? 'Low Voltage'
                          : 'Charging OK',
                      barColor: cur.volts < 12.2 ? '#FBBF24' : '#38BDF8',
                    },
                    {
                      label: 'ENGINE LOAD',
                      value: simObdConnected ? `${cur.load}` : '--',
                      unit: '%',
                      pct: simObdConnected ? cur.load : 0,
                      status: !simObdConnected
                        ? 'Waiting for adapter'
                        : cur.load > 75
                          ? 'Heavy Load'
                          : 'Calculated Load',
                      barColor: palette.accent,
                    },
                    {
                      label: 'INTAKE AIR',
                      value: simObdConnected ? `${toDisplayTemp(cur.intakeC)}` : '--',
                      unit: tempUnit,
                      pct: simObdConnected
                        ? Math.min(100, Math.max(10, Math.round(((cur.intakeC + 10) / 80) * 100)))
                        : 0,
                      status: !simObdConnected ? 'Waiting for adapter' : 'Manifold IAT',
                      barColor: '#60A5FA',
                    },
                    {
                      label: 'THROTTLE',
                      value: simObdConnected ? `${cur.throttle}` : '--',
                      unit: '%',
                      pct: simObdConnected ? cur.throttle : 0,
                      status: !simObdConnected ? 'Waiting for adapter' : 'Throttle Position',
                      barColor: '#A78BFA',
                    },
                  ];

                  return (
                    <div className="flex-1 grid grid-cols-3 grid-rows-2 gap-2.5 sm:gap-3.5 min-h-0">
                      {gauges.map((g) => (
                        <button
                          key={g.label}
                          type="button"
                          onClick={() =>
                            setSimObdPreset((p) => ((p + 1) % 3) as 0 | 1 | 2)
                          }
                          title="Click to simulate idle / cruise / spirited OBD readings"
                          style={{
                            backgroundColor: `${palette.cardBg}5C`,
                            borderColor: `${palette.border}44`,
                          }}
                          className="rounded-2xl border backdrop-blur-md p-3 sm:p-4 flex flex-col justify-between text-left hover:brightness-110 transition-all cursor-pointer min-h-0"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] sm:text-xs font-mono font-semibold tracking-wider text-white/75">
                              {g.label}
                            </span>
                            <span className="text-[10px] sm:text-[11px] text-white/60 truncate">
                              {g.status}
                            </span>
                          </div>
                          <div className="flex items-baseline gap-1.5 my-1">
                            <span className="text-2xl sm:text-4xl font-bold tabular-nums text-white leading-none">
                              {g.value}
                            </span>
                            <span className="text-xs sm:text-base font-semibold text-white/75">
                              {g.unit}
                            </span>
                          </div>
                          <div className="w-full h-2 rounded-full bg-white/12 overflow-hidden">
                            <div
                              style={{
                                width: `${g.pct}%`,
                                backgroundColor: g.barColor,
                              }}
                              className="h-full rounded-full transition-all duration-300"
                            />
                          </div>
                        </button>
                      ))}
                    </div>
                  );
                })()}
              </div>

              {/* PAGE 1 (MAIN HOME PAGE): 3-Column Frosted Card Area */}
              <div className="w-1/2 h-full relative flex gap-3 sm:gap-4 px-4 sm:px-5 pb-1.5 min-h-0 min-w-0 shrink-0">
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
                  {/* Highway Car Artwork (Generic Car or Fusion) */}
                  <img
                    src={
                      launcherCfg.carGraphic === 'fusion'
                        ? fusionCarRoadImg
                        : genericCarRoadImg
                    }
                    alt={
                      launcherCfg.carGraphic === 'fusion'
                        ? 'Fusion on neon blue highway'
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

                  {/* BT Connected Frosted Glass Button (Opens Bluetooth Connection App) */}
                  <button
                    type="button"
                    onClick={() => setSimBtAppOpen(true)}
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
                    <div className="text-lg sm:text-2xl font-bold text-white leading-tight text-center">
                      {simBtConnectedDevice ? 'BT Connected' : 'BT Disconnected'}
                    </div>
                  </button>
              </div>
              <div className="flex-[28] min-h-0" />
            </div>

            {/* RIGHT MEDIA COLUMN (Always Same Spot on the Right in Both Layouts) */}
            <div className="flex-1 flex flex-col gap-2.5 sm:gap-3 min-h-0 min-w-0 order-3">
                {/* RIGHT HERO CARD: Shared Dynamic Audio Card (Swipe left/right to switch BT Music ↔ NavRadio+) */}
                <div
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    mediaSwipeRef.current = {
                      x: e.clientX,
                      y: e.clientY,
                      active: true,
                      moved: false,
                    };
                  }}
                  onPointerMove={(e) => {
                    if (!mediaSwipeRef.current.active) return;
                    const dx = e.clientX - mediaSwipeRef.current.x;
                    const dy = e.clientY - mediaSwipeRef.current.y;
                    if (!mediaSwipeRef.current.moved) {
                      if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
                        mediaSwipeRef.current.moved = true;
                      } else {
                        return;
                      }
                    }
                    e.stopPropagation();
                    setMediaSwipeOffset(Math.max(-44, Math.min(44, dx)));
                  }}
                  onPointerUp={(e) => {
                    if (!mediaSwipeRef.current.active) return;
                    const dx = e.clientX - mediaSwipeRef.current.x;
                    const wasSwiping = mediaSwipeRef.current.moved;
                    mediaSwipeRef.current.active = false;
                    mediaSwipeRef.current.moved = false;
                    setMediaSwipeOffset(0);
                    if (wasSwiping) {
                      e.stopPropagation();
                      mediaJustSwipedRef.current = true;
                      window.setTimeout(() => {
                        mediaJustSwipedRef.current = false;
                      }, 0);
                      if (Math.abs(dx) > 36) {
                        setSimMediaSource((src) =>
                          src === 'bluetooth' ? 'navradio' : 'bluetooth'
                        );
                        setSimPlaying(true);
                      }
                    }
                  }}
                  onClickCapture={(e) => {
                    if (mediaJustSwipedRef.current) {
                      e.preventDefault();
                      e.stopPropagation();
                      mediaJustSwipedRef.current = false;
                    }
                  }}
                  onPointerCancel={() => {
                    mediaSwipeRef.current.active = false;
                    mediaSwipeRef.current.moved = false;
                    setMediaSwipeOffset(0);
                  }}
                  style={{
                    background:
                      simMediaSource === 'navradio'
                        ? `linear-gradient(145deg, ${palette.surfaceAlt}D4 0%, ${palette.accent}B8 100%)`
                        : `linear-gradient(145deg, ${palette.accentSoft}B8 0%, ${palette.surfaceAlt}C8 100%)`,
                    borderColor: `${palette.border}55`,
                  }}
                  className="flex-[72] rounded-2xl border backdrop-blur-md p-3.5 sm:p-4 relative overflow-hidden flex flex-col justify-between min-h-0 min-w-0 transition-all select-none touch-pan-y"
                >
                  {/* Translucent top-right watermark switches dynamically between Music & Radio */}
                  <div className="pointer-events-none absolute -top-5 -right-5 w-24 h-24 rounded-full bg-white/10 flex items-center justify-center">
                    {simMediaSource === 'navradio' ? (
                      <Radio className="w-10 h-10 text-white/25" />
                    ) : (
                      <Music className="w-10 h-10 text-white/25" />
                    )}
                  </div>

                  {/* Top Row: Source Indicator / Manual Switch + Swipe Hint */}
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setSimMediaSource((src) =>
                          src === 'bluetooth' ? 'navradio' : 'bluetooth'
                        )
                      }
                      title="Swipe left or right on this card (or click) to switch between Bluetooth Music and NavRadio+"
                      className="inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-white hover:text-white bg-white/14 hover:bg-white/22 px-2.5 py-1 rounded-lg transition-colors shrink-0 cursor-pointer"
                    >
                      {simMediaSource === 'navradio' ? (
                        <>
                          <Radio className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                          <span>NavRadio+</span>
                        </>
                      ) : (
                        <>
                          <Bluetooth className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                          <span>BT Music</span>
                        </>
                      )}
                    </button>
                    <span className="text-[10px] sm:text-xs font-mono text-white/55 pointer-events-none">
                      ‹ Swipe ›
                    </span>
                  </div>

                  {/* Center Readout: Bluetooth Track Info OR NavRadio+ Frequency, RDS & Presets */}
                  <div
                    style={{
                      transform: `translateX(${mediaSwipeOffset}px)`,
                    }}
                    className={
                      mediaSwipeOffset === 0
                        ? 'relative z-10 transition-transform duration-200 ease-out'
                        : 'relative z-10'
                    }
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
                    <div className="relative z-10 text-center px-1 space-y-2 my-0.5">
                      <div>
                        <div className="text-2xl sm:text-4xl font-bold font-mono tabular-nums text-white leading-tight">
                          {currentStation.freq}{' '}
                          <span className="text-sm sm:text-lg font-medium text-white/85">
                            MHz
                          </span>
                        </div>
                        <div className="text-base sm:text-lg font-medium text-white/90 truncate mt-0.5">
                          {currentStation.rds}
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
                  </div>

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
            </div>
          </div>

          {/* Subtle Page Indicator Dots (Swipe Right for Left Page, Swipe Left for Main Home) */}
          <div className="relative z-10 flex items-center justify-center gap-2 pb-1.5 shrink-0">
            <button
              type="button"
              aria-label="Go to Left Page"
              onClick={() => setSimPage(0)}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                simPage === 0 ? 'w-5 bg-white' : 'w-1.5 bg-white/40 hover:bg-white/65'
              }`}
            />
            <button
              type="button"
              aria-label="Go to Main Home Page"
              onClick={() => setSimPage(1)}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                simPage === 1 ? 'w-5 bg-white' : 'w-1.5 bg-white/40 hover:bg-white/65'
              }`}
            />
          </div>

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
              style={{ backgroundColor: `${palette.background}F0` }}
              className="absolute inset-0 z-20 p-5 flex flex-col gap-3 backdrop-blur-md"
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
                      label: 'BT Music',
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
                      iconKey: 'music' as DockIconKey,
                      actionType: 'app' as const,
                    },
                    {
                      presetId: 'poweramp',
                      label: 'Poweramp',
                      packageName: 'com.maxmpz.audioplayer',
                      iconKey: 'headphones' as DockIconKey,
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
                      iconKey: 'music' as DockIconKey,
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
              className="absolute inset-0 z-20 p-5 flex flex-col gap-3.5 backdrop-blur-md"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-white">
                  <Settings className="w-4 h-4 text-sky-300" />
                  <span className="text-sm font-bold font-display">
                    Launcher Settings
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSimSettingsOpen(false)}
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
                  className="rounded-xl border p-3 flex flex-col justify-between gap-2 overflow-y-auto"
                >
                  <div className="space-y-1">
                    <div className="text-[11px] font-mono text-white/70">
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
                          className={`py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                            launcherCfg.speedUnit === unit
                              ? 'bg-white text-indigo-950'
                              : 'bg-white/10 text-white/85 hover:bg-white/20'
                          }`}
                        >
                          {unit === 'KMH' ? 'km/h' : 'mph'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="text-[11px] font-mono text-white/70">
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
                        className={`py-1.5 px-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                          launcherCfg.homeLayout !== 'center-speed'
                            ? 'bg-white text-indigo-950'
                            : 'bg-white/10 text-white/85 hover:bg-white/20'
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
                        className={`py-1.5 px-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                          launcherCfg.homeLayout === 'center-speed'
                            ? 'bg-white text-indigo-950'
                            : 'bg-white/10 text-white/85 hover:bg-white/20'
                        }`}
                      >
                        Center Speed
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="text-[11px] font-mono text-white/70">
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
                        className={`py-1.5 px-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                          launcherCfg.leftCardMode === 'speedometer-road'
                            ? 'bg-white text-indigo-950'
                            : 'bg-white/10 text-white/85 hover:bg-white/20'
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
                        className={`py-1.5 px-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                          launcherCfg.leftCardMode === 'comaps-map'
                            ? 'bg-white text-indigo-950'
                            : 'bg-white/10 text-white/85 hover:bg-white/20'
                        }`}
                      >
                        CoMaps PiP
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-[11px] font-mono text-white/70">
                      CAR GRAPHIC
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setLauncherCfg((prev) => ({
                            ...prev,
                            carGraphic: 'generic',
                          }))
                        }
                        className={`py-1.5 px-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                          launcherCfg.carGraphic !== 'fusion'
                            ? 'bg-white text-indigo-950'
                            : 'bg-white/10 text-white/85 hover:bg-white/20'
                        }`}
                      >
                        Generic Car
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setLauncherCfg((prev) => ({
                            ...prev,
                            carGraphic: 'fusion',
                          }))
                        }
                        className={`py-1.5 px-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                          launcherCfg.carGraphic === 'fusion'
                            ? 'bg-white text-indigo-950'
                            : 'bg-white/10 text-white/85 hover:bg-white/20'
                        }`}
                      >
                        Fusion
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-[11px] font-mono text-white/70">
                      BOTTOM DOCK ICONS
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSimSettingsOpen(false);
                        setSimIconPickerSlot(0);
                      }}
                      className="w-full py-1.5 px-3 rounded-lg bg-white/15 hover:bg-white/25 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <LayoutGrid className="w-3.5 h-3.5" />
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
                  <div className="text-[11px] font-mono text-white/70">
                    COLOR THEME
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {STOCK_THEME_PRESETS.slice(0, 4).map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => handleSelectThemePreset(preset.id)}
                        className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg border text-left transition-colors cursor-pointer ${
                          launcherCfg.themeId === preset.id
                            ? 'bg-white/25 border-white/60 text-white'
                            : 'bg-white/8 border-white/15 text-white/80 hover:bg-white/15'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full shrink-0 border border-white/40"
                          style={{ backgroundColor: preset.palette.accent }}
                        />
                        <span className="text-[11px] font-medium truncate">
                          {preset.name}
                        </span>
                      </button>
                    ))}
                  </div>
                  <div className="pt-2 border-t border-white/15 space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-mono text-white/70">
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
                      className="w-full py-1.5 px-3 rounded-lg bg-white text-indigo-950 font-semibold text-xs hover:bg-white/90 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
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
              Pre-configured to match the 7 icons in your photo (Navigation, BT, Apps, Settings, Radio, Music, Video). Change any slot here—or long-press any icon directly on your head unit later.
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

              {slot.actionType !== 'drawer' && slot.actionType !== 'launcher-settings' && (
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
              <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 dark:bg-slate-950 rounded-lg border border-slate-200 dark:border-slate-800">
                {(
                  [
                    { id: 'generic', label: 'Generic Car' },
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
