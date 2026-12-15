import { HostOS, VendorPlatform } from '../data/uis8581aData';

export interface ExtractorConfig {
  ipAddress: string;
  port: string;
  hostOs: HostOS;
  vendor: VendorPlatform;
  targetPackage: string;
  targetApkPath: string;
  outputDir: string;
  includeCompanionMcu: boolean;
  includeOdexFolder: boolean;
}

export interface ParsedPackageEntry {
  rawLine: string;
  apkPath: string;
  packageName: string;
  partition: string;
  parentDirectory: string;
  fileName: string;
  category: 'radio-primary' | 'mcu-companion' | 'media-other' | 'system';
  categoryLabel: string;
  confidenceNote: string;
}

export function isValidIpv4(ip: string): boolean {
  const trimmed = ip.trim();
  const parts = trimmed.split('.');
  if (parts.length !== 4) return false;
  return parts.every((part) => {
    if (!/^\d{1,3}$/.test(part)) return false;
    const num = Number(part);
    return num >= 0 && num <= 255;
  });
}

export function getDefaultPackageForVendor(vendor: VendorPlatform): {
  packageName: string;
  apkPath: string;
} {
  switch (vendor) {
    case 'hcn':
      return {
        packageName: 'com.hcn.autoradio',
        apkPath: '/system/priv-app/com.hcn.autoradio/com.hcn.autoradio.apk',
      };
    case 'fyt':
      return {
        packageName: 'com.syu.radio',
        apkPath: '/oem/app/190043001_com.syu.radio/190043001_com.syu.radio.apk',
      };
    case 'topway':
      return {
        packageName: 'com.ts.main.radio',
        apkPath: '/system/priv-app/TsRadio/TsRadio.apk',
      };
    case 'jitu':
      return {
        packageName: 'com.qf.radio',
        apkPath: '/system/priv-app/QFRadio/QFRadio.apk',
      };
    case 'auto':
    default:
      return {
        packageName: 'com.hcn.autoradio',
        apkPath: '/system/priv-app/com.hcn.autoradio/com.hcn.autoradio.apk',
      };
  }
}

export function parsePackageOutput(rawOutput: string): ParsedPackageEntry[] {
  const lines = rawOutput
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const entries: ParsedPackageEntry[] = [];

  for (const line of lines) {
    // Support both `package:/path/to/file.apk=com.example.pkg` and `package:/path/to/file.apk`
    const cleaned = line.replace(/^package:/i, '').trim();
    if (!cleaned.includes('.apk')) continue;

    let apkPath = cleaned;
    let packageName = '';

    const lastEqIndex = cleaned.lastIndexOf('=');
    if (lastEqIndex !== -1 && lastEqIndex > cleaned.lastIndexOf('.apk')) {
      apkPath = cleaned.slice(0, lastEqIndex).trim();
      packageName = cleaned.slice(lastEqIndex + 1).trim();
    } else {
      // Infer package name from filename if only `pm path` output was pasted
      const filePart = apkPath.split('/').pop() || '';
      const prefixStripped = filePart.replace(/^\d+_/, '').replace(/\.apk$/i, '');
      packageName = prefixStripped.includes('.') ? prefixStripped : 'unknown.package';
    }

    const pathSegments = apkPath.split('/').filter(Boolean);
    const partition =
      pathSegments.length >= 2 ? `/${pathSegments[0]}/${pathSegments[1]}` : '/system';
    const fileName = pathSegments[pathSegments.length - 1] || 'radio.apk';
    const parentDirectory =
      apkPath.lastIndexOf('/') > 0 ? apkPath.slice(0, apkPath.lastIndexOf('/')) : partition;

    const lowerPkg = packageName.toLowerCase();
    const lowerPath = apkPath.toLowerCase();

    let category: ParsedPackageEntry['category'] = 'system';
    let categoryLabel = 'System Package';
    let confidenceNote = 'Standard Android system component';

    if (
      lowerPkg.includes('radio') ||
      lowerPkg.includes('fmradio') ||
      lowerPath.includes('radio')
    ) {
      category = 'radio-primary';
      categoryLabel = 'Primary Radio APK';
      if (lowerPkg === 'com.hcn.autoradio') {
        confidenceNote = 'Verified HCN / Hengchen UIS8581A Radio App (com.hcn.autoradio)';
      } else if (lowerPkg === 'com.syu.radio') {
        confidenceNote = 'Verified FYT UIS8581A Radio App (OEM partition)';
      } else if (lowerPkg === 'com.ts.main.radio' || lowerPkg === 'com.topway.radio') {
        confidenceNote = 'Verified Topway TS18 UIS8581A Radio App';
      } else if (lowerPkg === 'com.qf.radio') {
        confidenceNote = 'Verified Jitu / QF001 UIS8581A Radio App';
      } else {
        confidenceNote = 'Matched radio keyword in package path';
      }
    } else if (
      lowerPkg === 'com.hcn.autoservice' ||
      lowerPkg === 'com.hcn.autosetting' ||
      lowerPkg === 'com.syu.ms' ||
      lowerPkg === 'com.ts.mainui' ||
      lowerPkg.includes('mcu')
    ) {
      category = 'mcu-companion';
      categoryLabel = 'MCU Companion / Host Service';
      if (lowerPkg === 'com.hcn.autoservice' || lowerPkg === 'com.hcn.autosetting') {
        confidenceNote = 'HCN Vehicle Service / Factory Settings MCU bridge';
      } else if (lowerPkg === 'com.syu.ms') {
        confidenceNote = 'FYT Main Server (handles hardware radio tuning & MCU serial comms)';
      } else if (lowerPkg === 'com.ts.mainui') {
        confidenceNote = 'Topway MainUI (often embeds the actual radio UI resources on TS18)';
      } else {
        confidenceNote = 'MCU hardware bridge service';
      }
    } else if (
      lowerPkg.includes('hcn') ||
      lowerPkg.includes('syu') ||
      lowerPkg.includes('bt') ||
      lowerPkg.includes('music') ||
      lowerPkg.includes('ts.') ||
      lowerPkg.includes('qf.')
    ) {
      category = 'media-other';
      categoryLabel = 'Vendor Media / CAN App';
      confidenceNote = 'Sibling vendor media/CANBus/Bluetooth application';
    }

    entries.push({
      rawLine: line,
      apkPath,
      packageName,
      partition,
      parentDirectory,
      fileName,
      category,
      categoryLabel,
      confidenceNote,
    });
  }

  // Sort so primary radio APKs appear first, then MCU companions, then vendor media, then system
  const order: Record<ParsedPackageEntry['category'], number> = {
    'radio-primary': 0,
    'mcu-companion': 1,
    'media-other': 2,
    system: 3,
  };

  return entries.sort((a, b) => order[a.category] - order[b.category]);
}

export interface GeneratedCommandSet {
  connectCommand: string;
  enableTcpOnDeviceCommand: string;
  discoverPackagesCommand: string;
  resolveExactPathCommand: string;
  pullSingleApkCommand: string;
  pullFullFolderCommand: string;
  pullCompanionCommand: string;
  localOutputFilePath: string;
}

export function generateAdbCommands(config: ExtractorConfig): GeneratedCommandSet {
  const endpoint = `${config.ipAddress.trim() || '192.168.1.100'}:${config.port.trim() || '5555'}`;
  const pkg = config.targetPackage.trim() || 'com.hcn.autoradio';
  const apkPath =
    config.targetApkPath.trim() ||
    '/system/priv-app/com.hcn.autoradio/com.hcn.autoradio.apk';

  const parentDir =
    apkPath.lastIndexOf('/') > 0
      ? apkPath.slice(0, apkPath.lastIndexOf('/'))
      : '/system/priv-app/com.hcn.autoradio';

  const cleanOutDir = (config.outputDir.trim() || './UIS8581A_Radio_Backup').replace(/[/\\]+$/, '');
  const isWindows = config.hostOs === 'win-cmd' || config.hostOs === 'win-ps';
  const sep = isWindows ? '\\' : '/';
  const sanitizedPkgFile = `${pkg.replace(/[^a-zA-Z0-9._-]/g, '_')}_UIS8581A.apk`;
  const localOutputFilePath = `${cleanOutDir}${sep}${sanitizedPkgFile}`;

  const connectCommand = `adb connect ${endpoint}`;
  const enableTcpOnDeviceCommand = `setprop service.adb.tcp.port ${config.port.trim() || '5555'} && stop adbd && start adbd`;

  let discoverPackagesCommand = '';
  if (config.hostOs === 'win-cmd') {
    discoverPackagesCommand = `adb -s ${endpoint} shell pm list packages -f | findstr /i "hcn autoradio radio syu ts qf fm"`;
  } else if (config.hostOs === 'win-ps') {
    discoverPackagesCommand = `adb -s ${endpoint} shell pm list packages -f | Select-String -Pattern "hcn|autoradio|radio|syu|ts|qf|fm"`;
  } else {
    discoverPackagesCommand = `adb -s ${endpoint} shell pm list packages -f | grep -iE "hcn|autoradio|radio|syu|ts|qf|fm"`;
  }

  const resolveExactPathCommand = `adb -s ${endpoint} shell pm path ${pkg}`;
  const pullSingleApkCommand = `adb -s ${endpoint} pull "${apkPath}" "${localOutputFilePath}"`;
  const pullFullFolderCommand = `adb -s ${endpoint} pull "${parentDir}" "${cleanOutDir}${sep}com.hcn.autoradio_folder"`;

  const companionPath =
    config.vendor === 'hcn'
      ? '/system/priv-app/com.hcn.autoservice/com.hcn.autoservice.apk'
      : config.vendor === 'topway'
      ? '/system/priv-app/MainUI/MainUI.apk'
      : '/oem/app/190043001_com.syu.ms/190043001_com.syu.ms.apk';
  const companionOutName =
    config.vendor === 'hcn'
      ? 'HCN_AutoService_com.hcn.autoservice.apk'
      : config.vendor === 'topway'
      ? 'Topway_MainUI_Companion.apk'
      : 'FYT_MainServer_com.syu.ms.apk';
  const pullCompanionCommand = `adb -s ${endpoint} pull "${companionPath}" "${cleanOutDir}${sep}${companionOutName}"`;

  return {
    connectCommand,
    enableTcpOnDeviceCommand,
    discoverPackagesCommand,
    resolveExactPathCommand,
    pullSingleApkCommand,
    pullFullFolderCommand,
    pullCompanionCommand,
    localOutputFilePath,
  };
}

export function generateExtractionScript(config: ExtractorConfig): {
  filename: string;
  content: string;
  languageLabel: string;
} {
  const endpoint = `${config.ipAddress.trim() || '192.168.1.100'}:${config.port.trim() || '5555'}`;
  const pkg = config.targetPackage.trim() || 'com.hcn.autoradio';
  const fallbackPath =
    config.targetApkPath.trim() ||
    '/system/priv-app/com.hcn.autoradio/com.hcn.autoradio.apk';
  const parentFolder =
    fallbackPath.lastIndexOf('/') > 0
      ? fallbackPath.slice(0, fallbackPath.lastIndexOf('/'))
      : '/system/priv-app/com.hcn.autoradio';
  const outDir = (config.outputDir.trim() || 'UIS8581A_Radio_Backup').replace(/^\.[\\/]/, '');
  const companionPkg =
    config.vendor === 'hcn'
      ? 'com.hcn.autoservice'
      : config.vendor === 'topway'
      ? 'com.ts.MainUI'
      : 'com.syu.ms';

  if (config.hostOs === 'win-cmd' || config.hostOs === 'win-ps') {
    const filename = `extract_uis8581a_${pkg.replace(/\./g, '_')}.bat`;
    const content = `@echo off
setlocal EnableDelayedExpansion
title UIS8581A Head Unit Radio APK Extractor (${pkg})

set "HEADUNIT_IP=${endpoint}"
set "TARGET_PKG=${pkg}"
set "FALLBACK_PATH=${fallbackPath}"
set "FOLDER_PATH=${parentFolder}"
set "OUT_DIR=%~dp0${outDir}"

echo ============================================================================
echo   UIS8581A Android Head Unit Radio APK Extractor (Wi-Fi ADB)
echo   Target Device : %HEADUNIT_IP%
echo   Target Package: %TARGET_PKG%
echo ============================================================================
echo.

if not exist "%OUT_DIR%" mkdir "%OUT_DIR%"

echo [1/4] Connecting to UIS8581A head unit over Wi-Fi ADB...
adb connect %HEADUNIT_IP%
echo.

echo [2/4] Querying exact APK path from Package Manager (adb shell pm path %TARGET_PKG%)...
set "RESOLVED_PATH="
for /f "tokens=2 delims=:" %%A in ('adb -s %HEADUNIT_IP% shell pm path %TARGET_PKG% 2^>nul') do (
    set "RESOLVED_PATH=%%A"
)

if defined RESOLVED_PATH (
    set "RESOLVED_PATH=!RESOLVED_PATH:~0,-1!"
    echo       Found live package path: !RESOLVED_PATH!
) else (
    echo       Using configured path:
    set "RESOLVED_PATH=%FALLBACK_PATH%"
    echo       !RESOLVED_PATH!
)
echo.

echo [3/4] Pulling primary Radio APK and full %TARGET_PKG% folder (including any oat/arm64 odex files)...
adb -s %HEADUNIT_IP% pull "!RESOLVED_PATH!" "%OUT_DIR%\\%TARGET_PKG%_UIS8581A.apk"
adb -s %HEADUNIT_IP% pull "%FOLDER_PATH%" "%OUT_DIR%\\%TARGET_PKG%_full_folder"
echo.

${
  config.includeCompanionMcu
    ? `echo [4/4] Pulling companion MCU service (${companionPkg})...
for /f "tokens=2 delims=:" %%M in ('adb -s %HEADUNIT_IP% shell pm path ${companionPkg} 2^>nul') do (
    set "MCU_PATH=%%M"
    set "MCU_PATH=!MCU_PATH:~0,-1!"
    adb -s %HEADUNIT_IP% pull "!MCU_PATH!" "%OUT_DIR%\\${companionPkg}_Companion.apk"
)`
    : `echo [4/4] Saving full head unit package list for reference...
adb -s %HEADUNIT_IP% shell pm list packages -f > "%OUT_DIR%\\all_headunit_packages.txt"`
}

echo.
echo ============================================================================
echo   Extraction Complete! Files saved to:
echo   %OUT_DIR%
echo ============================================================================
pause
`;
    return {
      filename,
      content,
      languageLabel: 'Windows Batch Script (.bat)',
    };
  }

  const filename = `extract_uis8581a_${pkg.replace(/\./g, '_')}.sh`;
  const content = `#!/usr/bin/env bash
set -euo pipefail

HEADUNIT_IP="${endpoint}"
TARGET_PKG="${pkg}"
FALLBACK_PATH="${fallbackPath}"
FOLDER_PATH="${parentFolder}"
OUT_DIR="./${outDir}"

echo "============================================================================"
echo "  UIS8581A Android Head Unit Radio APK Extractor (Wi-Fi ADB)"
echo "  Target Device : \${HEADUNIT_IP}"
echo "  Target Package: \${TARGET_PKG}"
echo "============================================================================"
echo ""

mkdir -p "\${OUT_DIR}"

echo "[1/4] Connecting to UIS8581A head unit over Wi-Fi ADB..."
adb connect "\${HEADUNIT_IP}"
echo ""

echo "[2/4] Querying exact APK path from Package Manager (pm path \${TARGET_PKG})..."
RAW_PATH=\$(adb -s "\${HEADUNIT_IP}" shell pm path "\${TARGET_PKG}" | head -n 1 | tr -d '\\r' || true)

if [[ "\${RAW_PATH}" == package:* ]]; then
  RESOLVED_PATH="\${RAW_PATH#package:}"
  echo "      Found live package path: \${RESOLVED_PATH}"
else
  RESOLVED_PATH="\${FALLBACK_PATH}"
  echo "      Using configured path: \${RESOLVED_PATH}"
fi
echo ""

echo "[3/4] Pulling primary Radio APK and full \${TARGET_PKG} directory..."
adb -s "\${HEADUNIT_IP}" pull "\${RESOLVED_PATH}" "\${OUT_DIR}/\${TARGET_PKG}_UIS8581A.apk"
adb -s "\${HEADUNIT_IP}" pull "\${FOLDER_PATH}" "\${OUT_DIR}/\${TARGET_PKG}_full_folder" || true
echo ""

${
  config.includeCompanionMcu
    ? `echo "[4/4] Pulling companion MCU service (${companionPkg})..."
MCU_RAW=\$(adb -s "\${HEADUNIT_IP}" shell pm path "${companionPkg}" | head -n 1 | tr -d '\\r' || true)
if [[ "\${MCU_RAW}" == package:* ]]; then
  MCU_PATH="\${MCU_RAW#package:}"
  adb -s "\${HEADUNIT_IP}" pull "\${MCU_PATH}" "\${OUT_DIR}/${companionPkg}_Companion.apk"
fi`
    : `echo "[4/4] Saving full head unit package inventory..."
adb -s "\${HEADUNIT_IP}" shell pm list packages -f > "\${OUT_DIR}/all_headunit_packages.txt"`
}

echo ""
echo "============================================================================"
echo "  Extraction Complete! Files saved in: \${OUT_DIR}"
ls -lh "\${OUT_DIR}"
echo "============================================================================"
`;

  return {
    filename,
    content,
    languageLabel: 'macOS / Linux Bash Script (.sh)',
  };
}
