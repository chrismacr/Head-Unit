/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import {
  Terminal,
  Copy,
  Check,
  Download,
  Wifi,
  FolderSearch,
  KeyRound,
  Wrench,
  Sun,
  Moon,
  ChevronRight,
  RotateCcw,
  FileCode2,
  HardDriveDownload,
  SlidersHorizontal,
} from 'lucide-react';
import {
  VendorPlatform,
  HostOS,
  KNOWN_UIS8581A_RADIO_PACKAGES,
  UIS8581A_FACTORY_PINS,
  SAMPLE_TERMINAL_OUTPUTS,
  UIS8581A_TROUBLESHOOTING,
} from './data/uis8581aData';
import {
  ExtractorConfig,
  isValidIpv4,
  getDefaultPackageForVendor,
  parsePackageOutput,
  generateAdbCommands,
  generateExtractionScript,
} from './utils/adbGenerator';
import LauncherStudio from './components/LauncherStudio';

type ActiveSection = 'launcher' | 'extractor' | 'wizard' | 'root' | 'parser' | 'matrix' | 'pins' | 'troubleshooting';

const STORAGE_KEY = 'uis8581a_extractor_state_v2';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [activeSection, setActiveSection] = useState<ActiveSection>('launcher');
  const [activeWizardStep, setActiveWizardStep] = useState<number>(1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([1]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [pinSearchQuery, setPinSearchQuery] = useState<string>('');
  const [matrixFilterVendor, setMatrixFilterVendor] = useState<'all' | VendorPlatform>('all');
  const [bootPartitionSize, setBootPartitionSize] = useState<string>('67108864');

  const todayZa001Pin = useMemo(() => {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    return `${yyyy}.${mm}.${dd}`;
  }, []);

  const [config, setConfig] = useState<ExtractorConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // ignore localStorage read errors
    }
    return {
      ipAddress: '192.168.43.112',
      port: '5555',
      hostOs: 'win-cmd',
      vendor: 'hcn',
      targetPackage: 'com.hcn.autoradio',
      targetApkPath: '/system/priv-app/com.hcn.autoradio/com.hcn.autoradio.apk',
      outputDir: './UIS8581A_Radio_Backup',
      includeCompanionMcu: true,
      includeOdexFolder: true,
    };
  });

  const [rawTerminalInput, setRawTerminalInput] = useState<string>(
    SAMPLE_TERMINAL_OUTPUTS[config.vendor] || SAMPLE_TERMINAL_OUTPUTS.hcn
  );

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // ignore write errors
    }
  }, [config]);

  const handleVendorChange = (vendor: VendorPlatform) => {
    const defaults = getDefaultPackageForVendor(vendor);
    setConfig((prev) => ({
      ...prev,
      vendor,
      targetPackage: defaults.packageName,
      targetApkPath: defaults.apkPath,
    }));
    setRawTerminalInput(SAMPLE_TERMINAL_OUTPUTS[vendor]);
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1800);
  };

  const toggleStepCompleted = (stepNumber: number) => {
    setCompletedSteps((prev) =>
      prev.includes(stepNumber)
        ? prev.filter((s) => s !== stepNumber)
        : [...prev, stepNumber]
    );
  };

  const commands = useMemo(() => generateAdbCommands(config), [config]);
  const scriptFile = useMemo(() => generateExtractionScript(config), [config]);
  const parsedPackages = useMemo(
    () => parsePackageOutput(rawTerminalInput),
    [rawTerminalInput]
  );

  const ipValid = isValidIpv4(config.ipAddress);

  const handleDownloadScript = () => {
    const blob = new Blob([scriptFile.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = scriptFile.filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleSelectParsedPackage = (pkgName: string, apkPath: string) => {
    setConfig((prev) => ({
      ...prev,
      targetPackage: pkgName,
      targetApkPath: apkPath,
    }));
  };

  const filteredPins = useMemo(() => {
    const q = pinSearchQuery.trim().toLowerCase();
    if (!q) return UIS8581A_FACTORY_PINS;
    return UIS8581A_FACTORY_PINS.filter(
      (item) =>
        item.pin.toLowerCase().includes(q) ||
        item.brands.toLowerCase().includes(q) ||
        item.platform.toLowerCase().includes(q) ||
        item.purpose.toLowerCase().includes(q)
    );
  }, [pinSearchQuery]);

  const filteredKnownPackages = useMemo(() => {
    if (matrixFilterVendor === 'all') return KNOWN_UIS8581A_RADIO_PACKAGES;
    return KNOWN_UIS8581A_RADIO_PACKAGES.filter((p) => p.vendor === matrixFilterVendor);
  }, [matrixFilterVendor]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="flex items-center justify-between gap-8 px-6 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 sticky top-0 z-30">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setActiveSection('wizard');
          }}
          className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100 font-display whitespace-nowrap shrink-0"
        >
          UIS8581A APK Extractor
        </a>

        {/* Zone 2: Clean single-line text navigation tabs */}
        <nav className="hidden md:flex items-center gap-5 text-sm font-medium text-slate-600 dark:text-slate-400">
          <button
            type="button"
            onClick={() => setActiveSection('launcher')}
            className={`hover:text-slate-900 dark:hover:text-slate-100 transition-colors whitespace-nowrap shrink-0 pb-0.5 cursor-pointer ${
              activeSection === 'launcher'
                ? 'text-slate-900 dark:text-white underline underline-offset-8 decoration-amber-500 decoration-2'
                : ''
            }`}
          >
            1280×720 Launcher
          </button>
          <button
            type="button"
            onClick={() => setActiveSection('extractor')}
            className={`hover:text-slate-900 dark:hover:text-slate-100 transition-colors whitespace-nowrap shrink-0 pb-0.5 cursor-pointer ${
              activeSection === 'extractor'
                ? 'text-slate-900 dark:text-white underline underline-offset-8 decoration-amber-500 decoration-2'
                : ''
            }`}
          >
            APK Extractor
          </button>
          <button
            type="button"
            onClick={() => setActiveSection('wizard')}
            className={`hover:text-slate-900 dark:hover:text-slate-100 transition-colors whitespace-nowrap shrink-0 pb-0.5 cursor-pointer ${
              activeSection === 'wizard'
                ? 'text-slate-900 dark:text-white underline underline-offset-8 decoration-amber-500 decoration-2'
                : ''
            }`}
          >
            APK Wizard
          </button>
          <button
            type="button"
            onClick={() => setActiveSection('root')}
            className={`hover:text-slate-900 dark:hover:text-slate-100 transition-colors whitespace-nowrap shrink-0 pb-0.5 cursor-pointer ${
              activeSection === 'root'
                ? 'text-slate-900 dark:text-white underline underline-offset-8 decoration-amber-500 decoration-2'
                : ''
            }`}
          >
            ZA001 Root
          </button>
          <button
            type="button"
            onClick={() => setActiveSection('parser')}
            className={`hover:text-slate-900 dark:hover:text-slate-100 transition-colors whitespace-nowrap shrink-0 pb-0.5 cursor-pointer ${
              activeSection === 'parser'
                ? 'text-slate-900 dark:text-white underline underline-offset-8 decoration-amber-500 decoration-2'
                : ''
            }`}
          >
            Path Parser
          </button>
          <button
            type="button"
            onClick={() => setActiveSection('pins')}
            className={`hover:text-slate-900 dark:hover:text-slate-100 transition-colors whitespace-nowrap shrink-0 pb-0.5 cursor-pointer ${
              activeSection === 'pins' || activeSection === 'matrix' || activeSection === 'troubleshooting'
                ? 'text-slate-900 dark:text-white underline underline-offset-8 decoration-amber-500 decoration-2'
                : ''
            }`}
          >
            PINs & Packages
          </button>
        </nav>

        {/* Zone 3: Theme toggle + Export Script */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle color theme"
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={handleDownloadScript}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-950 bg-amber-500 hover:bg-amber-400 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Script ({config.hostOs === 'unix' ? '.sh' : '.bat'})</span>
          </button>
        </div>
      </header>

      {/* Main Full-Width Workspace Viewport */}
      <div className="flex-1 max-w-[1440px] w-full mx-auto">
        <main className="p-6 lg:p-8 space-y-8">
          {/* Mobile Section Switcher */}
          <div className="flex md:hidden items-center gap-1.5 overflow-x-auto pb-2 border-b border-slate-200 dark:border-slate-800">
            {(
              [
                { id: 'launcher', label: '1280×720 Launcher' },
                { id: 'extractor', label: 'APK Extractor' },
                { id: 'wizard', label: 'APK Wizard' },
                { id: 'root', label: 'ZA001 Root' },
                { id: 'parser', label: 'Path Parser' },
                { id: 'pins', label: 'PINs & Packages' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveSection(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 cursor-pointer ${
                  activeSection === tab.id
                    ? 'bg-amber-500 text-slate-950 font-semibold'
                    : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Context Header Banner (shown on APK Extractor / ADB tabs) */}
          {activeSection !== 'launcher' && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono">
                  <span>Unisoc UIS8581A (SC9863A)</span>
                  <span aria-hidden="true">·</span>
                  <span>Wi-Fi ADB {config.ipAddress}:{config.port}</span>
                  <span aria-hidden="true">·</span>
                  <span>{config.targetPackage}</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
                  Extract Radio APK Over Wireless ADB
                </h1>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(commands.pullSingleApkCommand, 'header-quick-pull')
                  }
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedId === 'header-quick-pull' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Copied Pull Command</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-amber-500" />
                      <span>Copy Quick Pull Command</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* VIEW 0: CUSTOM 1280x720 LAUNCHER BUILDER & CLOUD APK GENERATOR */}
          {activeSection === 'launcher' && (
            <LauncherStudio
              headUnitIp={config.ipAddress}
              headUnitPort={config.port}
            />
          )}

          {/* VIEW 0B: DEDICATED APK EXTRACTOR CONFIGURATION TAB (Previously Sidebar) */}
          {activeSection === 'extractor' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left Card: Head Unit Connection & Platform */}
              <div className="border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 p-6 space-y-6">
                <div>
                  <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 font-display">
                    Head Unit Connection
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Unisoc UIS8581A · Octa-Core A55
                  </p>
                </div>

                {/* UIS8581A Vendor Variant Selector */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    UIS8581A Firmware Platform
                  </label>
                  <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 dark:bg-slate-950 rounded-lg border border-slate-200 dark:border-slate-800">
                    {(
                      [
                        { id: 'hcn', label: 'HCN (com.hcn.*)' },
                        { id: 'fyt', label: 'FYT (Mekede/Teyes)' },
                        { id: 'topway', label: 'Topway (TS18)' },
                        { id: 'jitu', label: 'Jitu / QF001' },
                      ] as const
                    ).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleVendorChange(item.id)}
                        className={`px-2.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap truncate cursor-pointer ${
                          config.vendor === item.id
                            ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-amber-400 shadow-xs'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Wi-Fi IP Address & Port */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2 space-y-1.5">
                    <label
                      htmlFor="hu-ip"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Head Unit Wi-Fi IP
                    </label>
                    <input
                      id="hu-ip"
                      type="text"
                      value={config.ipAddress}
                      onChange={(e) =>
                        setConfig((prev) => ({ ...prev, ipAddress: e.target.value }))
                      }
                      placeholder="192.168.1.142"
                      className={`w-full px-3 py-2 text-xs font-mono rounded-lg bg-slate-50 dark:bg-slate-950 border ${
                        ipValid
                          ? 'border-slate-200 dark:border-slate-800 focus:border-amber-500'
                          : 'border-rose-500 focus:border-rose-500'
                      } text-slate-900 dark:text-slate-100 focus:outline-none`}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="hu-port"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      ADB Port
                    </label>
                    <input
                      id="hu-port"
                      type="text"
                      value={config.port}
                      onChange={(e) =>
                        setConfig((prev) => ({ ...prev, port: e.target.value }))
                      }
                      placeholder="5555"
                      className="w-full px-3 py-2 text-xs font-mono rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                </div>
                {!ipValid && (
                  <p className="text-xs text-rose-600 dark:text-rose-400">
                    Enter a valid IPv4 address from Settings → Wi-Fi on your head unit.
                  </p>
                )}

                {/* Host Computer OS */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Your Computer Shell
                  </label>
                  <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 dark:bg-slate-950 rounded-lg border border-slate-200 dark:border-slate-800">
                    {(
                      [
                        { id: 'win-cmd', label: 'Win CMD' },
                        { id: 'win-ps', label: 'PowerShell' },
                        { id: 'unix', label: 'Mac / Linux' },
                      ] as const
                    ).map((os) => (
                      <button
                        key={os.id}
                        type="button"
                        onClick={() => setConfig((prev) => ({ ...prev, hostOs: os.id }))}
                        className={`px-2 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          config.hostOs === os.id
                            ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-amber-400 shadow-xs'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                        }`}
                      >
                        {os.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Card: Target Package, APK Path & Extraction Checklist */}
              <div className="border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 p-6 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div>
                    <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 font-display">
                      Target Package &amp; Extraction Options
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Used across APK Wizard, Path Parser, and generated extraction scripts
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="target-pkg"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Target Radio Package Name
                    </label>
                    <input
                      id="target-pkg"
                      type="text"
                      value={config.targetPackage}
                      onChange={(e) =>
                        setConfig((prev) => ({ ...prev, targetPackage: e.target.value }))
                      }
                      className="w-full px-3 py-2 text-xs font-mono rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 focus:border-amber-500 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="target-path"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Resolved Head Unit APK Path
                    </label>
                    <input
                      id="target-path"
                      type="text"
                      value={config.targetApkPath}
                      onChange={(e) =>
                        setConfig((prev) => ({ ...prev, targetApkPath: e.target.value }))
                      }
                      className="w-full px-3 py-2 text-xs font-mono rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 focus:border-amber-500 focus:outline-none"
                    />
                  </div>

                  <label className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300 cursor-pointer select-none pt-1">
                    <input
                      type="checkbox"
                      checked={config.includeCompanionMcu}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          includeCompanionMcu: e.target.checked,
                        }))
                      }
                      className="rounded border-slate-300 dark:border-slate-700 text-amber-500 focus:ring-amber-500"
                    />
                    <span>Also pull MCU Server / MainUI APK</span>
                  </label>
                </div>

                {/* Wizard Checklist Progress Summary */}
                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>Extraction Checklist</span>
                    <span className="font-mono tabular-nums">
                      {completedSteps.length} / 4 steps
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-500 transition-transform duration-150 origin-left"
                      style={{
                        transform: `scaleX(${Math.min(1, completedSteps.length / 4)})`,
                      }}
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setActiveSection('wizard')}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-950 bg-amber-500 hover:bg-amber-400 rounded-lg transition-colors cursor-pointer"
                    >
                      <span>Open APK Wizard</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        handleVendorChange('hcn');
                        setCompletedSteps([1]);
                        setActiveWizardStep(1);
                      }}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 border border-slate-200 dark:border-slate-800 rounded-lg transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset Configuration</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* VIEW 1: GUIDED 4-STEP EXTRACTION WIZARD */}
          {activeSection === 'wizard' && (
            <div className="space-y-6">
              {/* Dedicated com.hcn.autoradio (/Android/data vs Hidden /system) Diagnostic Card */}
              <div className="border border-amber-500/40 dark:border-amber-500/30 rounded-xl bg-white dark:bg-slate-900 p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-amber-600 dark:text-amber-400 font-mono">
                      <span>Package Confirmed: com.hcn.autoradio</span>
                      <span aria-hidden="true">·</span>
                      <span>Why /Android/data is empty</span>
                      <span aria-hidden="true">·</span>
                      <span>How to reach hidden /system APK</span>
                    </div>
                    <h2 className="text-base font-bold text-slate-900 dark:text-white font-display mt-0.5">
                      Found `com.hcn.autoradio` in `/Android/data`? Here Is Where the Real APK Lives
                    </h2>
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  The stock File Manager on your head unit only shows <strong>Internal Shared Storage</strong> (<code className="font-mono">/sdcard/</code>), where <code className="font-mono text-amber-600 dark:text-amber-400">/Android/data/com.hcn.autoradio</code> is just an empty user-cache folder. However, finding that folder proves 100% that your radio app’s internal package ID is <code className="font-mono font-semibold text-slate-900 dark:text-white">com.hcn.autoradio</code>. Choose either method below to extract the actual APK from the hidden root partition:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 space-y-2.5">
                    <div className="font-semibold text-slate-900 dark:text-white">
                      Method 1: Via Wi-Fi ADB (Finds the Hidden Partition Automatically)
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      You don’t need to know whether the APK is in <code className="font-mono">/system</code>, <code className="font-mono">/product</code>, or <code className="font-mono">/vendor</code>. Run this command to make Android tell you the exact hidden APK file path:
                    </p>
                    <div className="p-2.5 rounded bg-slate-950 border border-slate-800 flex items-center justify-between gap-2">
                      <code className="font-mono text-amber-400 break-all">
                        {commands.resolveExactPathCommand}
                      </code>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(
                            commands.resolveExactPathCommand,
                            'hcn-pm-path-cmd'
                          )
                        }
                        className="px-2.5 py-1 text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 rounded whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {copiedId === 'hcn-pm-path-cmd' ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400">
                      It will output a line like <code className="font-mono text-emerald-500">package:/system/priv-app/HcnAutoradio/HcnAutoradio.apk</code>. Paste that line into <strong>Step 3</strong> below (or click <strong>Export Script</strong> above to run it automatically).
                    </p>
                  </div>

                  <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 space-y-2.5">
                    <div className="font-semibold text-slate-900 dark:text-white">
                      Method 2: On the Head Unit Without a PC (Bypasses Hidden `/system`)
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      Because the built-in File Manager hides the root <code className="font-mono">/system</code> partition, use Android’s Package Manager to export <code className="font-mono text-amber-600 dark:text-amber-400">com.hcn.autoradio</code> straight to your visible storage:
                    </p>
                    <ol className="list-decimal list-inside space-y-1 text-slate-600 dark:text-slate-300">
                      <li>
                        Install <strong>APK Extractor</strong> (or <strong>FX File Explorer</strong> / <strong>Cx File Explorer</strong>) from Google Play or a USB stick on your head unit.
                      </li>
                      <li>
                        Open the app, select <strong>Apps</strong> → toggle on <strong>Show System Apps</strong> (top-right menu).
                      </li>
                      <li>
                        Search for <code className="font-mono font-semibold">com.hcn.autoradio</code> (or <strong>Radio</strong>) and tap <strong>Extract / Backup APK</strong>.
                      </li>
                      <li>
                        It will save the `.apk` directly into <code className="font-mono">/Download</code> or <code className="font-mono">/ExtractedApks</code> in your normal File Manager so you can copy it to a USB drive!
                      </li>
                    </ol>
                  </div>
                </div>
              </div>

              {/* Step Selector Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                {[
                  {
                    step: 1,
                    title: '01. Enable Wi-Fi ADB',
                    subtitle: 'Unlock UIS8581A TCP port 5555',
                  },
                  {
                    step: 2,
                    title: '02. Connect & Locate',
                    subtitle: 'Find OEM radio package path',
                  },
                  {
                    step: 3,
                    title: '03. Resolve Exact Path',
                    subtitle: 'Handle 9-digit FYT prefix',
                  },
                  {
                    step: 4,
                    title: '04. Pull APK & Backup',
                    subtitle: 'Extract APK + MCU dependencies',
                  },
                ].map((item) => {
                  const isCurrent = activeWizardStep === item.step;
                  const isDone = completedSteps.includes(item.step);
                  return (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => setActiveWizardStep(item.step)}
                      className={`text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                        isCurrent
                          ? 'bg-white dark:bg-slate-900 border-amber-500'
                          : 'bg-white/50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold font-display text-slate-900 dark:text-slate-100 whitespace-nowrap">
                          {item.title}
                        </span>
                        <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                          {isDone ? 'Done' : `Step ${item.step}`}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 truncate">
                        {item.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Active Step Card */}
              <div className="border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 p-6 space-y-6">
                {activeWizardStep === 1 && (
                  <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                          Step 1 of 4 · Head Unit Preparation
                        </p>
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white font-display mt-1">
                          Unlock Wireless ADB on Your UIS8581A Head Unit
                        </h2>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          if (!completedSteps.includes(1)) toggleStepCompleted(1);
                          setActiveWizardStep(2);
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Next: Connect & Locate</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                          Method A: Factory Settings Menu (Recommended)
                        </h3>
                        <ol className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300 list-decimal list-inside">
                          <li>
                            Connect both your UIS8581A head unit and your laptop to the{' '}
                            <strong className="text-slate-900 dark:text-white">
                              same Wi-Fi network or phone hotspot
                            </strong>
                            .
                          </li>
                          <li>
                            On the head unit, open{' '}
                            <strong className="text-slate-900 dark:text-white">
                              Settings → Car Settings → Factory Settings
                            </strong>
                            .
                          </li>
                          <li>
                            Enter your UIS8581A vendor PIN:{' '}
                            <code className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-amber-600 dark:text-amber-400 font-mono text-xs">
                              {config.vendor === 'hcn'
                                ? '8878 (or 8888 / 0000)'
                                : config.vendor === 'fyt'
                                ? '3368 (or 5768)'
                                : config.vendor === 'topway'
                                ? '8888 (or 1617 / 7890)'
                                : '8878 / 3368 / 8888'}
                            </code>
                            .
                          </li>
                          <li>
                            Toggle ON{' '}
                            <strong className="text-slate-900 dark:text-white">
                              Wireless ADB / USB Debugging
                            </strong>{' '}
                            and note your head unit’s IP address under{' '}
                            <strong className="text-slate-900 dark:text-white">
                              Settings → Network & Internet → Wi-Fi
                            </strong>
                            .
                          </li>
                        </ol>
                      </div>

                      <div className="space-y-3">
                        <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                          Method B: On-Device Terminal Activation (If Toggle Is Hidden)
                        </h3>
                        <p className="text-sm text-slate-600 dark:text-slate-300">
                          Many FYT UIS8581A ROMs run inside a privileged shell or hide the Wireless Debugging switch. Open any Terminal Emulator app on the head unit and run:
                        </p>
                        <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between gap-3">
                          <code className="text-xs font-mono text-amber-400 break-all">
                            {commands.enableTcpOnDeviceCommand}
                          </code>
                          <button
                            type="button"
                            onClick={() =>
                              handleCopy(
                                commands.enableTcpOnDeviceCommand,
                                'step1-setprop'
                              )
                            }
                            className="px-2.5 py-1.5 text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-md whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            {copiedId === 'step1-setprop' ? 'Copied' : 'Copy'}
                          </button>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Tip: If your Android 11/12 UIS8581A unit uses Android’s standard "Wireless debugging" menu with a random 5-digit port (e.g. 39412), enter that port number in the APK Extractor tab.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activeWizardStep === 2 && (
                  <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                          Step 2 of 4 · Wireless ADB Link & Discovery
                        </p>
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white font-display mt-1">
                          Connect From Your Computer & List Radio Packages
                        </h2>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          if (!completedSteps.includes(2)) toggleStepCompleted(2);
                          setActiveWizardStep(3);
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Next: Resolve Exact Path</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                            1. Connect to UIS8581A over Wi-Fi ({config.hostOs})
                          </span>
                          <span className="text-xs text-slate-500 font-mono">
                            Port {config.port}
                          </span>
                        </div>
                        <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between gap-3">
                          <code className="text-xs sm:text-sm font-mono text-emerald-400 break-all">
                            {commands.connectCommand}
                          </code>
                          <button
                            type="button"
                            onClick={() =>
                              handleCopy(commands.connectCommand, 'step2-connect')
                            }
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-md whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            {copiedId === 'step2-connect' ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-400" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                            2. Scan All Installed Radio & OEM Packages With Full APK Paths
                          </span>
                          <span className="text-xs text-slate-500 font-mono">
                            Uses {config.hostOs === 'win-cmd' ? 'findstr' : config.hostOs === 'win-ps' ? 'Select-String' : 'grep'}
                          </span>
                        </div>
                        <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between gap-3">
                          <code className="text-xs sm:text-sm font-mono text-amber-400 break-all">
                            {commands.discoverPackagesCommand}
                          </code>
                          <button
                            type="button"
                            onClick={() =>
                              handleCopy(
                                commands.discoverPackagesCommand,
                                'step2-discover'
                              )
                            }
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-md whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            {copiedId === 'step2-discover' ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-400" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Why this matters on UIS8581A: FYT firmware names the radio file with a reseller prefix like{' '}
                          <code className="font-mono text-slate-700 dark:text-slate-300">
                            /oem/app/190043001_com.syu.radio/190043001_com.syu.radio.apk
                          </code>
                          . Running the command above reveals your unit’s exact prefix.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activeWizardStep === 3 && (
                  <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                          Step 3 of 4 · Automatic Path Resolution
                        </p>
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white font-display mt-1">
                          Paste Your Terminal Output to Pinpoint the APK Path
                        </h2>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          if (!completedSteps.includes(3)) toggleStepCompleted(3);
                          setActiveWizardStep(4);
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Next: Pull APK</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <label
                            htmlFor="wizard-parser-input"
                            className="text-xs font-semibold text-slate-700 dark:text-slate-300"
                          >
                            Paste output of `pm list packages -f` or `pm path`:
                          </label>
                          <button
                            type="button"
                            onClick={() =>
                              setRawTerminalInput(SAMPLE_TERMINAL_OUTPUTS[config.vendor])
                            }
                            className="text-xs text-amber-600 dark:text-amber-400 hover:underline cursor-pointer"
                          >
                            Load {config.vendor.toUpperCase()} Sample
                          </button>
                        </div>
                        <textarea
                          id="wizard-parser-input"
                          rows={6}
                          value={rawTerminalInput}
                          onChange={(e) => setRawTerminalInput(e.target.value)}
                          placeholder="package:/oem/app/190043001_com.syu.radio/190043001_com.syu.radio.apk=com.syu.radio"
                          className="w-full p-3 text-xs font-mono rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 focus:border-amber-500 focus:outline-none"
                        />
                      </div>

                      <div className="space-y-2">
                        <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                          Detected Packages (Click to set as extraction target):
                        </span>
                        <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                          {parsedPackages.length === 0 ? (
                            <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 text-xs text-slate-500">
                              No `package:/...apk` lines detected yet. Paste your ADB output on the left.
                            </div>
                          ) : (
                            parsedPackages.map((item) => {
                              const isSelected =
                                config.targetApkPath === item.apkPath;
                              return (
                                <button
                                  key={item.rawLine}
                                  type="button"
                                  onClick={() =>
                                    handleSelectParsedPackage(
                                      item.packageName,
                                      item.apkPath
                                    )
                                  }
                                  className={`w-full text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                                    isSelected
                                      ? 'border-amber-500 bg-amber-500/5'
                                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                                  }`}
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="text-xs font-bold font-mono text-slate-900 dark:text-white">
                                      {item.packageName}
                                    </span>
                                    <span className="text-xs text-slate-500 dark:text-slate-400">
                                      {item.categoryLabel} · {item.partition}
                                    </span>
                                  </div>
                                  <p className="text-xs font-mono text-slate-600 dark:text-slate-300 truncate mt-1">
                                    {item.apkPath}
                                  </p>
                                </button>
                              );
                            })
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeWizardStep === 4 && (
                  <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                          Step 4 of 4 · Execute APK Extraction
                        </p>
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white font-display mt-1">
                          Pull Radio APK & Companion Files to Your Computer
                        </h2>
                      </div>
                      <button
                        type="button"
                        onClick={handleDownloadScript}
                        className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download One-Click {scriptFile.filename}</span>
                      </button>
                    </div>

                    <div className="space-y-4">
                      {/* Command 1: Pull Single Radio APK */}
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-slate-700 dark:text-slate-300">
                            Primary Radio APK Pull Command
                          </span>
                          <span className="text-slate-500 font-mono">
                            Saves to {commands.localOutputFilePath}
                          </span>
                        </div>
                        <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between gap-3">
                          <code className="text-xs sm:text-sm font-mono text-emerald-400 break-all">
                            {commands.pullSingleApkCommand}
                          </code>
                          <button
                            type="button"
                            onClick={() =>
                              handleCopy(
                                commands.pullSingleApkCommand,
                                'step4-pull-single'
                              )
                            }
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-md whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            {copiedId === 'step4-pull-single' ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-400" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      {/* Command 2: Pull Entire Package Directory (including oat/arm64 odex/vdex) */}
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-slate-700 dark:text-slate-300">
                            Full Directory Pull (Includes `oat/arm64/*.odex` & `.vdex` if ROM is odexed)
                          </span>
                          <span className="text-slate-500 font-mono">
                            Recommended for decompiling
                          </span>
                        </div>
                        <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between gap-3">
                          <code className="text-xs sm:text-sm font-mono text-amber-400 break-all">
                            {commands.pullFullFolderCommand}
                          </code>
                          <button
                            type="button"
                            onClick={() =>
                              handleCopy(
                                commands.pullFullFolderCommand,
                                'step4-pull-folder'
                              )
                            }
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-md whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            {copiedId === 'step4-pull-folder' ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-400" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      {/* Command 3: Pull Companion MCU / MainUI APK */}
                      {config.includeCompanionMcu && (
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-slate-700 dark:text-slate-300">
                              Companion MCU Service / MainUI Pull Command
                            </span>
                            <span className="text-slate-500 font-mono">
                              {config.vendor === 'hcn'
                                ? 'com.hcn.autoservice (HCN vehicle & radio MCU bridge)'
                                : config.vendor === 'topway'
                                ? 'com.ts.MainUI (holds shared TS18 radio resources)'
                                : 'com.syu.ms (FYT MCU serial radio bridge)'}
                            </span>
                          </div>
                          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between gap-3">
                            <code className="text-xs sm:text-sm font-mono text-slate-300 break-all">
                              {commands.pullCompanionCommand}
                            </code>
                            <button
                              type="button"
                              onClick={() =>
                                handleCopy(
                                  commands.pullCompanionCommand,
                                  'step4-pull-mcu'
                                )
                              }
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-md whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              {copiedId === 'step4-pull-mcu' ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                                  <span>Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Automated One-Click Script Preview & Exporter */}
              <div className="border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono">
                      <span>Automated Batch Extraction</span>
                      <span aria-hidden="true">·</span>
                      <span>{scriptFile.languageLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>Dynamic `pm path` lookup</span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display mt-0.5">
                      One-Click Automated Extraction Script ({scriptFile.filename})
                    </h3>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopy(scriptFile.content, 'script-full-copy')}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedId === 'script-full-copy' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                          <span>Copied Script</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Script</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleDownloadScript}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download {scriptFile.filename}</span>
                    </button>
                  </div>
                </div>

                <pre className="p-4 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300 overflow-x-auto leading-relaxed max-h-72">
                  {scriptFile.content}
                </pre>
              </div>
            </div>
          )}

          {/* VIEW 1B: UIS8581A WITH MCU ZA001 ROOT & MAGISK AVB WORKBENCH */}
          {activeSection === 'root' && (
            <div className="space-y-6">
              {/* Important Note: Root vs Non-Root APK Extraction */}
              <div className="border border-amber-500/40 dark:border-amber-500/30 rounded-xl bg-white dark:bg-slate-900 p-5 space-y-3">
                <div className="flex items-center gap-2 text-xs text-amber-600 dark:text-amber-400 font-mono">
                  <span>Hardware: Unisoc UIS8581A (SC9863A)</span>
                  <span aria-hidden="true">·</span>
                  <span>MCU Branch: ZA001 (HCN / Hengchen)</span>
                  <span aria-hidden="true">·</span>
                  <span>Android Verified Boot (AVB 2.0)</span>
                </div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white font-display">
                  Rooting UIS8581A (MCU ZA001) & Unlocking Developer ADB
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  <strong>Note before rooting:</strong> If your only goal is to extract <code className="font-mono text-amber-600 dark:text-amber-400">com.hcn.autoradio.apk</code>, you <strong>do not need root</strong>—unlocking Developer Options (Phase 1 below) or installing the free <strong>APK Extractor</strong> app on the head unit lets you export <code className="font-mono">com.hcn.autoradio.apk</code> immediately. If you want full <strong>Magisk Root</strong> to modify <code className="font-mono">/system</code> or replace system apps in-place, follow Phases 1–4 below.
                </p>
              </div>

              {/* Phase 1 & Phase 2 Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Phase 1: ZA001 Dynamic Date Password */}
                <div className="border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 p-5 space-y-4">
                  <div>
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      Phase 1 · Unlock ZA001 Developer Options
                    </p>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white font-display mt-0.5">
                      ZA001 Date-Based Developer Password (`YYYY.MM.DD`)
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    On <strong>MCU ZA001</strong> firmware builds, tapping <strong>Settings → About Device → Build Number</strong> 7 times opens a password prompt that uses the head unit’s current clock date formatted with dots:
                  </p>
                  <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between gap-3">
                    <div>
                      <div className="text-xs text-slate-400">Today’s ZA001 Developer PIN:</div>
                      <div className="text-lg font-bold font-mono text-amber-400 tabular-nums mt-0.5">
                        {todayZa001Pin}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(todayZa001Pin, 'za001-date-pin')}
                      className="px-3 py-1.5 text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-md whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedId === 'za001-date-pin' ? 'Copied PIN' : 'Copy PIN'}
                    </button>
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 list-disc list-inside">
                    <li>
                      Make sure the date Matches the clock displayed on your head unit screen (incl. the two dots, e.g. <code className="font-mono">{todayZa001Pin}</code>).
                    </li>
                    <li>
                      If your ZA001 build uses a static Developer PIN instead, try <code className="font-mono text-slate-900 dark:text-white">8878</code>, <code className="font-mono text-slate-900 dark:text-white">8888</code>, <code className="font-mono text-slate-900 dark:text-white">8288</code>, or <code className="font-mono text-slate-900 dark:text-white">000000</code>.
                    </li>
                    <li>
                      Once inside Developer Options, enable <strong>USB Debugging</strong> (and <strong>OEM Unlocking</strong> if present).
                    </li>
                  </ul>
                </div>

                {/* Phase 2: Switch ZA001 USB Mode from Host to Device */}
                <div className="border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 p-5 space-y-4">
                  <div>
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      Phase 2 · Enable ZA001 ADB Daemon (`adbd`)
                    </p>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white font-display mt-0.5">
                      Switch USB Mode from `Host` to `Device`
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    By default, ZA001 keeps both USB ports in <strong>Host</strong> mode (for reading flash drives), which blocks ADB from starting. To activate ADB:
                  </p>
                  <ol className="space-y-2 text-xs text-slate-600 dark:text-slate-300 list-decimal list-inside">
                    <li>
                      Go to <strong>Settings → Car Infotainment → Factory Settings</strong> and enter PIN <code className="font-mono text-amber-600 dark:text-amber-400 font-semibold">8878</code> (or <code className="font-mono font-semibold">8888</code>).
                    </li>
                    <li>
                      Locate <strong>USB Settings / USB Mode</strong> (or <strong>OTG Mode</strong>) and switch it from <strong>Host</strong> to <strong>Device</strong>.
                    </li>
                    <li>
                      This starts the <code className="font-mono">adbd</code> service so you can connect over Wi-Fi ADB (<code className="font-mono">adb connect {config.ipAddress}:5555</code>) or via the 4-pin USB port.
                    </li>
                    <li>
                      <em>Remember to switch it back to Host after you finish so your USB flash drives work again.</em>
                    </li>
                  </ol>
                </div>
              </div>

              {/* Phase 3 & 4: Magisk Boot.img Patching + Unisoc AVB 2.0 Signing */}
              <div className="border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 p-6 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      Phase 3 & 4 · Magisk `boot.img` Patching & Unisoc AVB Signing
                    </p>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display mt-0.5">
                      How to Root UIS8581A (ZA001) Without Triggering an AVB Bootloop
                    </h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <label
                      htmlFor="boot-size-input"
                      className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap"
                    >
                      `boot.img` Size (Bytes):
                    </label>
                    <input
                      id="boot-size-input"
                      type="text"
                      value={bootPartitionSize}
                      onChange={(e) => setBootPartitionSize(e.target.value)}
                      className="w-28 px-2.5 py-1.5 text-xs font-mono rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  One-click root APKs (KingRoot, KingoRoot) fail on UIS8581A Android 10+. To gain root, you must patch your stock <code className="font-mono">boot.img</code> using the <strong>Magisk App</strong> and then <strong>re-sign the AVB hash footer</strong> with <code className="font-mono">avbtool</code>. Flashing an unsigned Magisk boot image on Unisoc UIS8581A will fail verification against <code className="font-mono">vbmeta-sign.img</code>.
                </p>

                <div className="space-y-4">
                  {/* Step A */}
                  <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 space-y-2">
                    <div className="text-xs font-bold text-slate-900 dark:text-white">
                      1. Extract Stock `boot.img` From Your Matching ZA001 Firmware Zip & Patch With Magisk
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      Obtain the exact ZA001 update package matching your build date (e.g. <code className="font-mono">ZA001_...zip</code>) and screen resolution. Copy <code className="font-mono">boot.img</code> to a USB drive, install the official <strong>Magisk APK</strong> on your head unit, tap <strong>Install → Select and Patch a File</strong>, and select <code className="font-mono">boot.img</code>. Pull the patched image to your computer:
                    </p>
                    <div className="p-3 rounded bg-slate-950 border border-slate-800 flex items-center justify-between gap-3">
                      <code className="text-xs font-mono text-emerald-400 break-all">
                        {`adb -s ${config.ipAddress}:${config.port} pull /sdcard/Download/magisk_patched.img ./boot_magisk.img`}
                      </code>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(
                            `adb -s ${config.ipAddress}:${config.port} pull /sdcard/Download/magisk_patched.img ./boot_magisk.img`,
                            'root-pull-patched'
                          )
                        }
                        className="px-2.5 py-1 text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 rounded whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {copiedId === 'root-pull-patched' ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                  </div>

                  {/* Step B */}
                  <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 space-y-2">
                    <div className="text-xs font-bold text-slate-900 dark:text-white">
                      2. Check Stock `boot.img` AVB Parameters & Re-Sign `boot_magisk.img` With `avbtool`
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      Unisoc UIS8581A uses a standard 4096-bit RSA test key (<code className="font-mono">rsa4096_vbmeta.pem</code>) for its <code className="font-mono">boot</code> partition hash footer. Run <code className="font-mono">avbtool.py</code> on your PC to inspect the stock image and sign your Magisk-patched image:
                    </p>
                    <div className="p-3 rounded bg-slate-950 border border-slate-800 flex items-center justify-between gap-3">
                      <code className="text-xs font-mono text-amber-400 break-all">
                        {`python3 avbtool.py add_hash_footer --image boot_magisk.img --partition_name boot --partition_size ${
                          bootPartitionSize.trim() || '67108864'
                        } --algorithm SHA256_RSA4096 --key rsa4096_vbmeta.pem`}
                      </code>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(
                            `python3 avbtool.py add_hash_footer --image boot_magisk.img --partition_name boot --partition_size ${
                              bootPartitionSize.trim() || '67108864'
                            } --algorithm SHA256_RSA4096 --key rsa4096_vbmeta.pem`,
                            'root-avbtool-sign'
                          )
                        }
                        className="px-2.5 py-1 text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 rounded whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {copiedId === 'root-avbtool-sign' ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                  </div>

                  {/* Step C */}
                  <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 space-y-2">
                    <div className="text-xs font-bold text-slate-900 dark:text-white">
                      3. Flash Signed `boot.img` via USB Firmware Update or Fastboot
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      Rename <code className="font-mono">boot_magisk.img</code> back to <code className="font-mono">boot.img</code> and place it inside your ZA001 USB update package (or flash via Fastboot if you have unlocked the Unisoc bootloader):
                    </p>
                    <div className="p-3 rounded bg-slate-950 border border-slate-800 flex items-center justify-between gap-3">
                      <code className="text-xs font-mono text-slate-200 break-all">
                        {`adb -s ${config.ipAddress}:${config.port} reboot bootloader && fastboot flash boot boot_magisk.img && fastboot reboot`}
                      </code>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(
                            `adb -s ${config.ipAddress}:${config.port} reboot bootloader && fastboot flash boot boot_magisk.img && fastboot reboot`,
                            'root-fastboot-flash'
                          )
                        }
                        className="px-2.5 py-1 text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 rounded whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {copiedId === 'root-fastboot-flash' ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* VIEW 2: FULL INTERACTIVE PATH PARSER */}
          {activeSection === 'parser' && (
            <div className="space-y-6">
              <div className="border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white font-display">
                      UIS8581A Package Path Analyzer
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Paste output from `adb shell pm list packages -f` to automatically classify radio packages, OEM partitions, and MCU dependencies.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {(['hcn', 'fyt', 'topway', 'jitu'] as const).map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setRawTerminalInput(SAMPLE_TERMINAL_OUTPUTS[v])}
                        className="px-3 py-1.5 text-xs font-medium border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Load {v.toUpperCase()} Sample
                      </button>
                    ))}
                  </div>
                </div>

                <textarea
                  rows={5}
                  value={rawTerminalInput}
                  onChange={(e) => setRawTerminalInput(e.target.value)}
                  placeholder="Paste terminal output lines starting with package:/..."
                  className="w-full p-3.5 text-xs font-mono rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 focus:border-amber-500 focus:outline-none"
                />

                <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-lg">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 text-xs font-semibold text-slate-600 dark:text-slate-400">
                        <th className="py-2.5 px-4">Package Identifier</th>
                        <th className="py-2.5 px-4">Role · Partition</th>
                        <th className="py-2.5 px-4">Head Unit APK Path</th>
                        <th className="py-2.5 px-4 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-xs">
                      {parsedPackages.map((pkg) => {
                        const isTarget = config.targetApkPath === pkg.apkPath;
                        return (
                          <tr
                            key={pkg.rawLine}
                            className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                          >
                            <td className="py-3 px-4 font-mono font-semibold text-slate-900 dark:text-white whitespace-nowrap">
                              {pkg.packageName}
                            </td>
                            <td className="py-3 px-4 text-slate-600 dark:text-slate-300 whitespace-nowrap">
                              {pkg.categoryLabel} ·{' '}
                              <span className="font-mono text-slate-500">
                                {pkg.partition}
                              </span>
                            </td>
                            <td className="py-3 px-4 font-mono text-slate-600 dark:text-slate-300 break-all">
                              {pkg.apkPath}
                            </td>
                            <td className="py-3 px-4 text-right whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => {
                                  handleSelectParsedPackage(
                                    pkg.packageName,
                                    pkg.apkPath
                                  );
                                  setActiveSection('wizard');
                                  setActiveWizardStep(4);
                                }}
                                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                                  isTarget
                                    ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-semibold'
                                    : 'bg-slate-100 dark:bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-slate-700 dark:text-slate-200'
                                }`}
                              >
                                {isTarget ? 'Selected Target' : 'Use For Pull'}
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* VIEW 3: KNOWN UIS8581A RADIO PACKAGE MATRIX */}
          {(activeSection === 'matrix' || activeSection === 'pins') && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white font-display">
                    Known UIS8581A Radio Packages & Partition Paths
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Select any known UIS8581A firmware package below to populate your ADB extraction commands.
                  </p>
                </div>

                {/* Interactive Filter Control */}
                <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800">
                  {(
                    [
                      { id: 'all', label: 'All Platforms' },
                      { id: 'hcn', label: 'HCN (com.hcn.*)' },
                      { id: 'fyt', label: 'FYT' },
                      { id: 'topway', label: 'Topway TS18' },
                      { id: 'jitu', label: 'Jitu / QF' },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setMatrixFilterVendor(tab.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        matrixFilterVendor === tab.id
                          ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-amber-400 shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredKnownPackages.map((item) => {
                  const isCurrent = config.targetPackage === item.packageName;
                  return (
                    <div
                      key={item.id}
                      className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                          <span>
                            {item.vendorLabel} · {item.partition}
                          </span>
                          <span className="font-mono">
                            {item.hasNumericPrefix ? '9-Digit Prefix' : 'Fixed Path'}
                          </span>
                        </div>
                        <h3 className="text-base font-bold font-mono text-slate-900 dark:text-white">
                          {item.packageName}
                        </h3>
                        <p className="text-xs font-mono text-amber-600 dark:text-amber-400 break-all">
                          {item.typicalApkPath}
                        </p>
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          {item.description}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          <strong className="text-slate-700 dark:text-slate-300">
                            MCU Binding:
                          </strong>{' '}
                          {item.mcuDependency}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          <strong className="text-slate-700 dark:text-slate-300">
                            Units:
                          </strong>{' '}
                          {item.commonBrands.join(' · ')}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy(
                              `adb -s ${config.ipAddress}:${config.port} shell pm path ${item.packageName}`,
                              `matrix-pm-${item.id}`
                            )
                          }
                          className="text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                        >
                          {copiedId === `matrix-pm-${item.id}`
                            ? 'Copied pm path command'
                            : 'Copy pm path check'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setConfig((prev) => ({
                              ...prev,
                              vendor: item.vendor,
                              targetPackage: item.packageName,
                              targetApkPath: item.typicalApkPath,
                            }));
                            setActiveSection('wizard');
                            setActiveWizardStep(4);
                          }}
                          className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            isCurrent
                              ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                              : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                          }`}
                        >
                          {isCurrent ? 'Active Target' : 'Select Package'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* VIEW 4 & 5: UIS8581A FACTORY SETTINGS PINS & TROUBLESHOOTING */}
          {(activeSection === 'pins' || activeSection === 'troubleshooting') && (
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white font-display">
                      UIS8581A Factory Settings & Developer PIN Reference
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Includes HCN / ZA001 (`8878`, `8888`, and dynamic `YYYY.MM.DD` `{todayZa001Pin}`), FYT (`3368`), and Topway (`1617`).
                    </p>
                  </div>
                  <input
                    type="search"
                    value={pinSearchQuery}
                    onChange={(e) => setPinSearchQuery(e.target.value)}
                    placeholder="Filter by brand, PIN, or platform..."
                    className="px-3.5 py-2 text-xs rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 focus:border-amber-500 focus:outline-none w-full sm:w-64"
                  />
                </div>

                <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 text-xs font-semibold text-slate-600 dark:text-slate-400">
                        <th className="py-3 px-4">PIN Code</th>
                        <th className="py-3 px-4">UIS8581A Platform</th>
                        <th className="py-3 px-4">Head Unit Brands</th>
                        <th className="py-3 px-4">Menu Path & Function</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-xs">
                      <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                        <td className="py-3.5 px-4 font-mono text-sm font-bold text-emerald-600 dark:text-emerald-400 whitespace-nowrap tabular-nums">
                          {todayZa001Pin}
                        </td>
                        <td className="py-3.5 px-4 font-medium text-slate-900 dark:text-white whitespace-nowrap">
                          MCU ZA001 (HCN UIS8581A)
                        </td>
                        <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">
                          Junsun V1 Plus / Pro, HCN ZA001 Boards
                        </td>
                        <td className="py-3.5 px-4 text-slate-500 dark:text-slate-400">
                          <div className="text-slate-800 dark:text-slate-200 font-medium">
                            Dynamic Date Password for Developer Options (YYYY.MM.DD)
                          </div>
                          <div className="font-mono text-xs mt-0.5">
                            Settings → About Device → Tap Build Number 7x → Enter {todayZa001Pin}
                          </div>
                        </td>
                      </tr>
                      {filteredPins.map((row) => (
                        <tr
                          key={row.pin}
                          className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                        >
                          <td className="py-3.5 px-4 font-mono text-sm font-bold text-amber-600 dark:text-amber-400 whitespace-nowrap tabular-nums">
                            {row.pin}
                          </td>
                          <td className="py-3.5 px-4 font-medium text-slate-900 dark:text-white whitespace-nowrap">
                            {row.platform}
                          </td>
                          <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">
                            {row.brands}
                          </td>
                          <td className="py-3.5 px-4 text-slate-500 dark:text-slate-400">
                            <div className="text-slate-800 dark:text-slate-200 font-medium">
                              {row.purpose}
                            </div>
                            <div className="font-mono text-xs mt-0.5">{row.menuPath}</div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white font-display">
                    UIS8581A Wi-Fi ADB & Extraction Troubleshooting
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Solutions for common errors encountered on Unisoc UIS8581A ZA001, HCN, FYT, and Topway TS18 builds.
                  </p>
                </div>

                <div className="space-y-4">
                  {UIS8581A_TROUBLESHOOTING.map((item) => (
                    <div
                      key={item.id}
                      className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3"
                    >
                      <h3 className="text-sm font-bold font-mono text-slate-900 dark:text-white">
                        {item.symptom}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        <strong className="text-slate-900 dark:text-white">
                          Root Cause:
                        </strong>{' '}
                        {item.cause}
                      </p>
                      {item.fixCommand && (
                        <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between gap-3">
                          <code className="text-xs font-mono text-amber-400 break-all">
                            {item.fixCommand}
                          </code>
                          <button
                            type="button"
                            onClick={() =>
                              handleCopy(item.fixCommand!, `fix-${item.id}`)
                            }
                            className="px-2.5 py-1 text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 rounded whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            {copiedId === `fix-${item.id}` ? 'Copied' : 'Copy'}
                          </button>
                        </div>
                      )}
                      <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 list-disc list-inside">
                        {item.resolutionSteps.map((step, idx) => (
                          <li key={idx}>{step}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
