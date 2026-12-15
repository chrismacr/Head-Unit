export type VendorPlatform = 'hcn' | 'fyt' | 'topway' | 'jitu' | 'auto';
export type HostOS = 'win-cmd' | 'win-ps' | 'unix';

export interface KnownRadioPackage {
  id: string;
  vendor: VendorPlatform;
  vendorLabel: string;
  packageName: string;
  typicalApkPath: string;
  partition: string;
  mcuDependency: string;
  hasNumericPrefix: boolean;
  odexNotes: string;
  commonBrands: string[];
  description: string;
}

export interface FactoryPinEntry {
  pin: string;
  platform: string;
  brands: string;
  purpose: string;
  menuPath: string;
}

export interface TroubleshootingItem {
  id: string;
  symptom: string;
  cause: string;
  fixCommand?: string;
  resolutionSteps: string[];
}

export const KNOWN_UIS8581A_RADIO_PACKAGES: KnownRadioPackage[] = [
  {
    id: 'hcn-autoradio',
    vendor: 'hcn',
    vendorLabel: 'HCN / Hengchen Platform (UIS8581A)',
    packageName: 'com.hcn.autoradio',
    typicalApkPath: '/system/priv-app/com.hcn.autoradio/com.hcn.autoradio.apk',
    partition: '/system/priv-app',
    mcuDependency: 'Binds to com.hcn.autoservice / com.hcn.autosetting & com.hcn.autocan',
    hasNumericPrefix: false,
    odexNotes: 'Folder is titled com.hcn.autoradio (in /system/priv-app/ or /system/app/). Check inside for an oat/arm64/ subfolder containing .odex and .vdex files.',
    commonBrands: ['Junsun V1 Pro / V1 Plus (UIS8581A)', 'Hengchen HCN 8581A', 'Podofo HCN', 'Bosion'],
    description: 'HCN (Hengchen) automotive radio package for UIS8581A. Stored in a folder titled com.hcn.autoradio containing com.hcn.autoradio.apk (or HcnAutoradio.apk) plus optional oat/arm64/ odex files.'
  },
  {
    id: 'fyt-syu-radio',
    vendor: 'fyt',
    vendorLabel: 'FYT Platform (UIS8581A / SC9863A)',
    packageName: 'com.syu.radio',
    typicalApkPath: '/oem/app/190043001_com.syu.radio/190043001_com.syu.radio.apk',
    partition: '/oem/app',
    mcuDependency: 'Binds to com.syu.ms (Main Server) via AIDL Module 1 (Radio)',
    hasNumericPrefix: true,
    odexNotes: 'Usually standalone (un-odexed) inside /oem/app/ so skin modders can decompile with APKTool directly.',
    commonBrands: ['Mekede M200S/M300S/M400S', 'Navifly', 'Teyes CC2L/X1', 'Joying', 'Atoto S8'],
    description: 'Standard FYT radio application. On UIS8581A FYT firmware, the APK filename starts with a 9-digit OEM vendor prefix (e.g. 190043001_com.syu.radio.apk).'
  },
  {
    id: 'topway-ts18-radio',
    vendor: 'topway',
    vendorLabel: 'Topway TS18 (UIS8581A)',
    packageName: 'com.ts.main.radio',
    typicalApkPath: '/system/priv-app/TsRadio/TsRadio.apk',
    partition: '/system/priv-app',
    mcuDependency: 'Communicates with com.ts.MainUI and libts_mcu.so',
    hasNumericPrefix: false,
    odexNotes: 'On some TS18 builds, the radio UI is compiled directly inside MainUI.apk (com.ts.MainUI) while com.ts.main.radio acts as a stub launcher.',
    commonBrands: ['Topway TS18', 'Ownice', 'Isudar TS18', 'Eonon'],
    description: 'Topway TS18 radio package. If com.ts.main.radio is only ~100KB, also extract com.ts.MainUI (/system/priv-app/MainUI/MainUI.apk) which holds the shared radio assets.'
  },
  {
    id: 'topway-alt-radio',
    vendor: 'topway',
    vendorLabel: 'Topway Legacy / T3L / TS18 Variant',
    packageName: 'com.topway.radio',
    typicalApkPath: '/system/app/TopwayRadio/TopwayRadio.apk',
    partition: '/system/app',
    mcuDependency: 'Requires Topway MCU service bridge',
    hasNumericPrefix: false,
    odexNotes: 'May include an oat/arm64/ folder with .odex and .vdex files if the system partition is odexed.',
    commonBrands: ['Topway TS18 Custom', 'Xtrons', 'Seicane'],
    description: 'Standalone Topway radio package used on modular TS18 firmware releases where Radio is decoupled from MainUI.'
  },
  {
    id: 'jitu-qf001-radio',
    vendor: 'jitu',
    vendorLabel: 'Jitu / QF001 / XY Auto (UIS8581A)',
    packageName: 'com.qf.radio',
    typicalApkPath: '/system/priv-app/QFRadio/QFRadio.apk',
    partition: '/system/priv-app',
    mcuDependency: 'Talks to com.qf.mcu or com.xy.mcu server',
    hasNumericPrefix: false,
    odexNotes: 'Often paired with /custom/app/ theme overlays; check both /system/priv-app and /custom/app.',
    commonBrands: ['Jitu S-Series', 'Hizpo S1/S2/S3/S4', 'Ossuret'],
    description: 'Used on Hizpo/Ossuret S-Series UIS8581A units running QF001 firmware.'
  },
  {
    id: 'generic-unisoc-fm',
    vendor: 'auto',
    vendorLabel: 'Unisoc AOSP / Generic System Radio',
    packageName: 'com.android.fmradio',
    typicalApkPath: '/system/priv-app/FMRadio/FMRadio.apk',
    partition: '/system/priv-app',
    mcuDependency: 'Uses standard Unisoc FM HAL or vendor JNI wrapper',
    hasNumericPrefix: false,
    odexNotes: 'Check /system/priv-app/FMRadio/oat/arm64/ for FMRadio.odex and FMRadio.vdex if planning to decompile.',
    commonBrands: ['Generic UIS8581A', 'Podofo', 'Bosion'],
    description: 'Found on AOSP-derived UIS8581A firmware builds that rename the car radio package after the standard Android FM Radio identifier.'
  },
  {
    id: 'aftermarket-navradio',
    vendor: 'fyt',
    vendorLabel: 'Aftermarket Custom Radio (FYT / TS18)',
    packageName: 'com.navimods.radio',
    typicalApkPath: '/data/app/~~randomHash==/com.navimods.radio-hash==/base.apk',
    partition: '/data/app',
    mcuDependency: 'Hooks directly into FYT/Topway native radio serial interface',
    hasNumericPrefix: false,
    odexNotes: 'User-installed APK stored in /data/app/ as base.apk.',
    commonBrands: ['NavRadio+ Basic / Paid installed on UIS8581A'],
    description: 'Popular replacement radio app for UIS8581A head units. Stored in user data partition rather than /oem/app.'
  }
];

export const UIS8581A_FACTORY_PINS: FactoryPinEntry[] = [
  {
    pin: '8878',
    platform: 'HCN / Hengchen UIS8581A (com.hcn.*)',
    brands: 'Junsun V1 Pro / Plus (8581A), Hengchen HCN',
    purpose: 'HCN Factory Settings, CANBus & Developer/ADB Unlock',
    menuPath: 'Settings → Car Infotainment → Factory (PIN 8878 or 8888)'
  },
  {
    pin: '8888',
    platform: 'HCN / Topway TS18 / Jitu S-Series',
    brands: 'Junsun, Hizpo, Ossuret, Podofo, Topway',
    purpose: 'Main Factory Configuration & Developer Mode',
    menuPath: 'Settings → Car Infotainment → About Device → Gear Icon (PIN 8888)'
  },
  {
    pin: '3368',
    platform: 'FYT UIS8581A / UIS7862',
    brands: 'Mekede, Navifly, Joying, Atoto',
    purpose: 'Factory Settings & Hidden Network / ADB Menu',
    menuPath: 'Settings → Car Settings → Factory Settings (PIN 3368)'
  },
  {
    pin: '1617',
    platform: 'Topway TS18 / T3L',
    brands: 'Isudar, Ownice, Eonon',
    purpose: 'Advanced Engineering & Log/ADB Toggle',
    menuPath: 'Settings → Factory → Enter 1617 or 16176699'
  },
  {
    pin: '7890',
    platform: 'Topway TS18 Developer Unlock',
    brands: 'Topway TS10 / TS18 (Time-based suffix sometimes required)',
    purpose: 'Unlocks Android Developer Options & USB/Wi-Fi ADB',
    menuPath: 'Settings → System → About → Tap Build Number → Enter 7890 + Current Hour (24h)'
  },
  {
    pin: '5768',
    platform: 'FYT Developer / Log Menu',
    brands: 'Mekede / FYT Custom Skins',
    purpose: 'Opens FYT Engineering Log & Wireless Debugging toggle',
    menuPath: 'Settings → Factory → Enter 5768'
  },
  {
    pin: '0000',
    platform: 'Generic UIS8581A / Teyes / HCN',
    brands: 'Teyes CC2L / X1, Junsun Basic, Unbranded 8581A',
    purpose: 'Basic Factory Reset & App Manager Unlock',
    menuPath: 'Settings → Factory Settings (0000 or 000000)'
  }
];

export const SAMPLE_TERMINAL_OUTPUTS: Record<VendorPlatform, string> = {
  hcn: `package:/system/priv-app/com.hcn.autoradio/com.hcn.autoradio.apk=com.hcn.autoradio
package:/system/priv-app/com.hcn.autosetting/com.hcn.autosetting.apk=com.hcn.autosetting
package:/system/priv-app/com.hcn.autocan/com.hcn.autocan.apk=com.hcn.autocan
package:/system/priv-app/com.hcn.autoservice/com.hcn.autoservice.apk=com.hcn.autoservice
package:/system/priv-app/com.hcn.bluetooth/com.hcn.bluetooth.apk=com.hcn.bluetooth`,
  fyt: `package:/system/priv-app/SystemUI/SystemUI.apk=com.android.systemui
package:/oem/app/190043001_com.syu.ms/190043001_com.syu.ms.apk=com.syu.ms
package:/oem/app/190043001_com.syu.radio/190043001_com.syu.radio.apk=com.syu.radio
package:/oem/app/190043001_com.syu.bt/190043001_com.syu.bt.apk=com.syu.bt
package:/oem/app/190043001_com.syu.music/190043001_com.syu.music.apk=com.syu.music
package:/system/app/Launcher3/Launcher3.apk=com.android.launcher3`,
  topway: `package:/system/priv-app/SystemUI/SystemUI.apk=com.android.systemui
package:/system/priv-app/MainUI/MainUI.apk=com.ts.MainUI
package:/system/priv-app/TsRadio/TsRadio.apk=com.ts.main.radio
package:/system/app/TopwayRadio/TopwayRadio.apk=com.topway.radio
package:/system/priv-app/TsBt/TsBt.apk=com.ts.bt`,
  jitu: `package:/system/priv-app/QFMcuServer/QFMcuServer.apk=com.qf.mcu
package:/system/priv-app/QFRadio/QFRadio.apk=com.qf.radio
package:/system/priv-app/QFMusic/QFMusic.apk=com.qf.music
package:/custom/app/CarLauncher/CarLauncher.apk=com.qf.launcher`,
  auto: `package:/system/priv-app/com.hcn.autoradio/com.hcn.autoradio.apk=com.hcn.autoradio
package:/oem/app/190043001_com.syu.radio/190043001_com.syu.radio.apk=com.syu.radio
package:/system/priv-app/TsRadio/TsRadio.apk=com.ts.main.radio
package:/system/priv-app/FMRadio/FMRadio.apk=com.android.fmradio`
};

export const UIS8581A_TROUBLESHOOTING: TroubleshootingItem[] = [
  {
    id: 'android-data-empty',
    symptom: 'I only see /Android/data/com.hcn.autoradio (which is empty) and I do not have a /system folder',
    cause: 'Your head unit’s built-in File Manager only displays Internal Shared Storage (/sdcard), where /Android/data/com.hcn.autoradio is just an empty cache directory. The actual APK is stored in the hidden root partition (/system/priv-app, /product/app, or /vendor/app).',
    fixCommand: 'adb shell pm path com.hcn.autoradio',
    resolutionSteps: [
      'Finding com.hcn.autoradio inside /Android/data confirms your exact package name is com.hcn.autoradio!',
      'Easiest No-PC Method: Install "APK Extractor" or "Cx File Explorer" on the head unit → open Apps → enable "System Apps" → find Radio (com.hcn.autoradio) → tap Extract/Backup. It copies the hidden system APK directly into your normal Downloads folder!',
      'Wi-Fi ADB Method: Run `adb shell pm path com.hcn.autoradio` from your computer. Android will output the exact hidden path (e.g. `package:/system/priv-app/HcnAutoradio/HcnAutoradio.apk`), which you can then pull with `adb pull`.'
    ]
  },
  {
    id: 'conn-refused',
    symptom: 'cannot connect to 192.168.x.x:5555: No connection could be made (10061)',
    cause: 'The ADB TCP daemon (adbd) on port 5555 is not listening yet on the UIS8581A head unit.',
    fixCommand: 'setprop service.adb.tcp.port 5555 && stop adbd && start adbd',
    resolutionSteps: [
      'On FYT UIS8581A units, install a free terminal app (like Termux or Material Terminal) or use the built-in Factory Log menu.',
      'Open Settings → Factory Settings (PIN 3368 or 8888) and check if "Wireless ADB" or "USB Debugging" is toggled ON.',
      'In Android 10/12 Developer Options on UIS8581A, enable "Wireless debugging". Note that Android 11+ Random Port Wireless Debugging uses a dynamic port (e.g. 38123) instead of 5555 unless unlocked via Factory Settings.',
      'Alternatively, connect both your laptop and head unit to your phone’s Wi-Fi Hotspot to bypass home router AP client isolation.'
    ]
  },
  {
    id: 'remote-object-missing',
    symptom: 'adb: error: failed to stat remote object \'/oem/app/com.syu.radio.apk\': No such file or directory',
    cause: 'FYT UIS8581A firmware prepends a 9-digit dealer/reseller code to every APK in /oem/app/ (such as 190043001_com.syu.radio.apk).',
    fixCommand: 'adb shell pm path com.syu.radio',
    resolutionSteps: [
      'Never guess the filename inside /oem/app/. Always run `adb shell pm path com.syu.radio` first.',
      'Copy the full path returned after `package:` and paste it into Step 3 (Terminal Output Parser) above.',
      'Our One-Click Script (.bat / .sh) automatically queries `pm path` dynamically so it works with any dealer prefix.'
    ]
  },
  {
    id: 'stub-apk-size',
    symptom: 'Extracted com.ts.main.radio APK is very small (~80 KB) and contains no radio graphics',
    cause: 'On Topway TS18 UIS8581A units, the radio user interface and JNI bindings are bundled inside the monolithic com.ts.MainUI package.',
    fixCommand: 'adb shell pm path com.ts.MainUI',
    resolutionSteps: [
      'Run `adb shell pm path com.ts.MainUI` to locate `/system/priv-app/MainUI/MainUI.apk`.',
      'Pull `MainUI.apk` along with `TsRadio.apk`—the radio layout XMLs and drawable skins live inside `MainUI.apk`.'
    ]
  },
  {
    id: 'no-pc-usb-fallback',
    symptom: 'Wi-Fi ADB is completely locked out by the head unit firmware',
    cause: 'Some locked UIS8581A dealer builds strip `adbd` from starting over TCP/IP.',
    resolutionSteps: [
      'Plug a FAT32 USB flash drive into the head unit’s 4-pin or 6-pin rear USB harness.',
      'Install "APK Extractor" or "FX File Explorer" directly on the head unit (via Google Play or USB stick).',
      'In FX File Explorer, navigate to Root → `/oem/app` (FYT) or `/system/priv-app` (Topway) — these folders are world-readable (`rwxr-xr-x`) even without root!',
      'Copy `190043001_com.syu.radio.apk` directly onto your plugged-in USB flash drive.'
    ]
  }
];
