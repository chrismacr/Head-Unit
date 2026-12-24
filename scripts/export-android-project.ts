import fs from 'node:fs';
import path from 'node:path';
import {
  DEFAULT_DOCK_SLOTS,
  DEFAULT_STOCK_PALETTE,
  generateAndroidLauncherProject,
  type CarGraphic,
  type CoMapsPackage,
  type LauncherProjectConfig,
  type LeftCardMode,
  type RadioPackage,
  type SpeedUnit,
} from '../src/utils/androidLauncherGenerator';

const outDir = path.resolve(process.cwd(), process.env.ANDROID_OUT_DIR || 'android-launcher');

const speedUnit: SpeedUnit =
  process.env.LAUNCHER_SPEED_UNIT === 'MPH' ? 'MPH' : 'KMH';
const leftCardMode: LeftCardMode =
  process.env.LAUNCHER_LEFT_CARD_MODE === 'comaps-map'
    ? 'comaps-map'
    : 'speedometer-road';
const carGraphic: CarGraphic =
  process.env.LAUNCHER_CAR_GRAPHIC === 'fusion' ||
  process.env.LAUNCHER_CAR_GRAPHIC === 'truck' ||
  process.env.LAUNCHER_CAR_GRAPHIC === 'suv'
    ? process.env.LAUNCHER_CAR_GRAPHIC
    : 'generic';
const comapsPackage: CoMapsPackage =
  process.env.LAUNCHER_COMAPS_PKG === 'app.comaps.fdroid'
    ? 'app.comaps.fdroid'
    : 'app.comaps.google';
const radioPackage: RadioPackage =
  process.env.LAUNCHER_RADIO_PKG === 'com.navimods.radio.basic' ||
  process.env.LAUNCHER_RADIO_PKG === 'com.hcn.autoradio'
    ? process.env.LAUNCHER_RADIO_PKG
    : 'com.navimods.radio';

const config: LauncherProjectConfig = {
  appName: process.env.LAUNCHER_APP_NAME || 'ZA001 Car Launcher',
  packageId: process.env.LAUNCHER_PACKAGE_ID || 'com.za001.carlauncher',
  resolutionWidth: 1280,
  resolutionHeight: 720,
  themeId: 'stock-photo-indigo',
  palette: DEFAULT_STOCK_PALETTE,
  leftCardMode,
  carGraphic,
  middleCardMode: 'bt-status',
  speedUnit,
  comapsPackage,
  radioPackage,
  enableAlbumArtLookup: true,
  includeHcnReceptionPermission: true,
  dockSlots: DEFAULT_DOCK_SLOTS,
};

if (fs.existsSync(outDir)) {
  fs.rmSync(outDir, { recursive: true, force: true });
}
fs.mkdirSync(outDir, { recursive: true });

const files = generateAndroidLauncherProject(config);

for (const entry of files) {
  const fullPath = path.join(outDir, entry.path);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  if (typeof entry.content === 'string') {
    fs.writeFileSync(fullPath, entry.content, 'utf8');
  } else {
    fs.writeFileSync(fullPath, entry.content);
  }
}

const carArtworks = [
  {
    src: path.resolve(
      process.cwd(),
      'src/assets/images/generic_car_highway_1797456057889.jpg'
    ),
    dst: path.join(
      outDir,
      'app/src/main/res/drawable-nodpi/bg_car_generic_road.jpg'
    ),
    label: 'generic car artwork',
  },
  {
    src: path.resolve(
      process.cwd(),
      'src/assets/images/generic_truck_highway_1797693976006.jpg'
    ),
    dst: path.join(
      outDir,
      'app/src/main/res/drawable-nodpi/bg_car_truck_road.jpg'
    ),
    label: 'generic truck artwork',
  },
  {
    src: path.resolve(
      process.cwd(),
      'src/assets/images/generic_suv_highway_1797693977202.jpg'
    ),
    dst: path.join(
      outDir,
      'app/src/main/res/drawable-nodpi/bg_car_suv_road.jpg'
    ),
    label: 'generic SUV artwork',
  },
  {
    src: path.resolve(
      process.cwd(),
      'src/assets/images/ford_fusion_2008_highway_1797364889512.jpg'
    ),
    dst: path.join(
      outDir,
      'app/src/main/res/drawable-nodpi/bg_car_fusion_road.jpg'
    ),
    label: 'Fusion car artwork',
  },
  {
    src: path.resolve(process.cwd(), 'src/assets/images/mask_car_generic.png'),
    dst: path.join(
      outDir,
      'app/src/main/res/drawable-nodpi/mask_car_generic_road.png'
    ),
    label: 'generic car paint mask',
  },
  {
    src: path.resolve(process.cwd(), 'src/assets/images/mask_car_truck.png'),
    dst: path.join(
      outDir,
      'app/src/main/res/drawable-nodpi/mask_car_truck_road.png'
    ),
    label: 'truck paint mask',
  },
  {
    src: path.resolve(process.cwd(), 'src/assets/images/mask_car_suv.png'),
    dst: path.join(
      outDir,
      'app/src/main/res/drawable-nodpi/mask_car_suv_road.png'
    ),
    label: 'SUV paint mask',
  },
  {
    src: path.resolve(process.cwd(), 'src/assets/images/mask_car_fusion.png'),
    dst: path.join(
      outDir,
      'app/src/main/res/drawable-nodpi/mask_car_fusion_road.png'
    ),
    label: 'Fusion paint mask',
  },
];

for (const art of carArtworks) {
  if (!fs.existsSync(art.src)) {
    throw new Error(`Missing ${art.label} at ${art.src}`);
  }
  fs.mkdirSync(path.dirname(art.dst), { recursive: true });
  fs.copyFileSync(art.src, art.dst);
}

const launcherIconSrc = path.resolve(process.cwd(), 'src/assets/images/ic_launcher.png');
const launcherIconDst = path.join(outDir, 'app/src/main/res/mipmap-xxxhdpi/ic_launcher.png');
if (!fs.existsSync(launcherIconSrc)) {
  throw new Error(`Missing launcher PNG icon at ${launcherIconSrc}`);
}
fs.mkdirSync(path.dirname(launcherIconDst), { recursive: true });
fs.copyFileSync(launcherIconSrc, launcherIconDst);

const keystoreSrc = path.resolve(process.cwd(), 'android-signing/za001-launcher.p12');
const keystoreDst = path.join(outDir, 'app/za001-launcher.p12');
if (fs.existsSync(keystoreSrc)) {
  fs.mkdirSync(path.dirname(keystoreDst), { recursive: true });
  fs.copyFileSync(keystoreSrc, keystoreDst);
}

console.log(
  `Exported ${files.length + carArtworks.length + 2} Android launcher files to ${outDir} (${config.speedUnit}, ${config.leftCardMode}, ${config.carGraphic})`
);

