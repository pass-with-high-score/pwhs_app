export interface FlagshipProduct {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  iconUrl: string;
  screenshotUrl: string;
  screenshots: { url: string; caption: string }[];
  accentColor: string;
  repoName?: string;
  izzyPkg?: string;
  highlights: string[];
  platforms: string[];
  metrics: {
    downloadsLabel: string;
    playRating?: string;
    playReviews?: number;
    baselineStars?: number;
    baselineDownloads: number;
  };
  links: {
    website?: string;
    playStore?: string;
    github?: string;
    izzyOnDroid?: string;
    fdroid?: string;
  };
}

export interface EcosystemTool {
  name: string;
  repoName: string;
  description: string;
  language: string;
  url: string;
  baselineStars: number;
  tag: string;
}

export const FLAGSHIP_PRODUCTS: FlagshipProduct[] = [
  {
    id: "universal-installer",
    name: "Universal Installer",
    tagline: "All-in-One APK, XAPK & Split Bundle Installer",
    description:
      "100% ad-free package installer, deep APK analyzer, and extractor for Android. Supports XAPK/APKS/APKM bundles, OBB games, Shizuku & Root silent installs, AppShield malware scanning, and wireless Quick Drop to Phone, Android TV, and Wear OS.",
    category: "Android Utility • Flagship",
    iconUrl: "/images/universal-installer/icon.png",
    screenshotUrl: "/images/universal-installer/1.jpg",
    screenshots: [
      {
        url: "/images/universal-installer/1.jpg",
        caption: "Install APK, XAPK & split bundles with zero ads",
      },
      {
        url: "/images/universal-installer/4.jpg",
        caption: "Deep APK Inspector & 16 KB page size verification",
      },
      {
        url: "/images/universal-installer/5.jpg",
        caption: "AppShield 650 MB malware & Exodus tracker scanner",
      },
      {
        url: "/images/universal-installer/7.jpg",
        caption: "Decoded AndroidManifest.xml viewer & search",
      },
    ],
    accentColor: "#F97316",
    repoName: "universal-installer",
    izzyPkg: "app.pwhs.universalinstaller",
    highlights: ["Shizuku & Root", "APK Analyzer", "AppShield Scan", "Phone · TV · Watch"],
    platforms: ["Android", "Android TV", "Wear OS"],
    metrics: {
      downloadsLabel: "550K+ downloads",
      playRating: "4.78",
      playReviews: 776,
      baselineStars: 2110,
      baselineDownloads: 550317,
    },
    links: {
      website: "https://universal-installer.pwhs.app",
      playStore: "https://play.google.com/store/apps/details?id=app.pwhs.universalinstaller",
      github: "https://github.com/pass-with-high-score/universal-installer",
      izzyOnDroid: "https://apt.izzysoft.de/fdroid/index/apk/app.pwhs.universalinstaller",
    },
  },
  {
    id: "blockads",
    name: "BlockAds / ZephyrNG",
    tagline: "No-Root System-Wide Ad Blocker & DNS Firewall",
    description:
      "Lightweight, privacy-first Android firewall and DNS ad blocker powered by a local on-device VPN engine. Blocks trackers system-wide, encrypts DNS (DoH, DoT, DoQ, HTTP/3), supports WireGuard/Shadowsocks/V2Ray, and collects zero logs.",
    category: "Privacy & Security • Most Starred",
    iconUrl:
      "https://play-lh.googleusercontent.com/yB6zALVorJs3wmE1R4G6mAFrzdZhiHVsUPy22n-l5UE5OSK7ozD3tkauul_g2nOfjHHqk1WQP32i9qP9vX87FQ",
    screenshotUrl:
      "https://play-lh.googleusercontent.com/OwojGXkZRv-r91Q1dvd_ydgNBmLKqJpQ65GztBGpEbcfc99vqoihW3P2ZQq8UuyGKhDgrVNkafj4Gs9MkYadoA",
    screenshots: [
      {
        url: "https://play-lh.googleusercontent.com/OwojGXkZRv-r91Q1dvd_ydgNBmLKqJpQ65GztBGpEbcfc99vqoihW3P2ZQq8UuyGKhDgrVNkafj4Gs9MkYadoA",
        caption: "System-wide no-root firewall & DNS ad blocking",
      },
      {
        url: "https://play-lh.googleusercontent.com/3Wn3wiQDxxgEuuG4oxSeC3PfmE_f99CGXdnVD-EpGbFyrm3_0bvrLG0aEABWX-0JXAbHYUvfMQu4mtnURetUHQ",
        caption: "Encrypted DoH, DoT, DoQ & per-app network rules",
      },
      {
        url: "https://play-lh.googleusercontent.com/iHQvBsDu6Pqj6-eqzRPsL_7MqV9QyaTeANYTAp76rb-mmeDNfjwHJfznYAU7apOWGoLwBlwBRAAwL05v7Ma21Q",
        caption: "Real-time DNS query logs & zero telemetry",
      },
    ],
    accentColor: "#10B981",
    repoName: "blockads-android",
    izzyPkg: "app.pwhs.blockads",
    highlights: ["No-Root Firewall", "DoH / DoT / DoQ", "WireGuard & Proxy", "Zero Telemetry"],
    platforms: ["Android", "Android TV"],
    metrics: {
      downloadsLabel: "332K+ downloads",
      baselineStars: 3176,
      baselineDownloads: 332172,
    },
    links: {
      website: "https://blockads.pwhs.app",
      playStore: "https://play.google.com/store/apps/details?id=app.pwhs.blockads",
      github: "https://github.com/pass-with-high-score/blockads-android",
      izzyOnDroid: "https://apt.izzysoft.de/fdroid/index/apk/app.pwhs.blockads",
    },
  },
  {
    id: "aneko",
    name: "ANeko Reborn",
    tagline: "Ad-Free Shimeji Desktop Pets & Bongo Cat",
    description:
      "Nostalgic pixel-art screen pets that roam, climb, and chase your touch across any Android app. Includes interactive Bongo Cat music mode and a massive community catalog of 6,800+ hand-crafted Shimeji skins — 100% ad-free and offline.",
    category: "Lifestyle & Fun • Community Favorite",
    iconUrl:
      "https://play-lh.googleusercontent.com/TDs2SmG8M9nk5jokT6VSN5vW9RXS8O_IE51hUSCD0oDluO1I8lIcDccDpLM_C7lExmT5nYNhzPnoeGgmLuNOA1k",
    screenshotUrl:
      "https://play-lh.googleusercontent.com/ty9ta3doKiRDEpZovg2WYs88oOTKm1WZIHhM4Rh7Ay8ceKUIi9vT25Y-7dmxEq9KTYsLYlmv1CALgCFIqaZ3jg",
    screenshots: [
      {
        url: "https://play-lh.googleusercontent.com/ty9ta3doKiRDEpZovg2WYs88oOTKm1WZIHhM4Rh7Ay8ceKUIi9vT25Y-7dmxEq9KTYsLYlmv1CALgCFIqaZ3jg",
        caption: "Interactive Shimeji pixel pets roaming over any app",
      },
      {
        url: "https://play-lh.googleusercontent.com/NIIBAGU5-yl7uB23hamek4g0xko8Mj27_pAaRBHLUF-7IVBAwH0UlZPu2ecWdCAkmyVek964sFN98eyV7E9R",
        caption: "6,800+ hand-crafted skins & Bongo Cat music mode",
      },
    ],
    accentColor: "#F59E0B",
    repoName: "ANeko",
    highlights: ["6,800+ Skins", "Bongo Cat Mode", "Zero Ads", "Battery Friendly"],
    platforms: ["Android"],
    metrics: {
      downloadsLabel: "328K+ downloads",
      playRating: "4.78",
      playReviews: 264,
      baselineStars: 609,
      baselineDownloads: 328345,
    },
    links: {
      playStore: "https://play.google.com/store/apps/details?id=org.nqmgaming.aneko",
      github: "https://github.com/pass-with-high-score/ANeko",
    },
  },
  {
    id: "crystal-scan",
    name: "Crystal Scan",
    tagline: "100% Ad-Free QR & Barcode Scanner",
    description:
      "Instant 1D & 2D barcode reader built with zero banners, zero popups, and zero trackers. Features WiFi QR auto-connect, gallery & clipboard scanning, continuous batch mode, CSV export, and Google Safe Browsing link checks.",
    category: "Privacy Utility • 5.0★ Rated",
    iconUrl:
      "https://play-lh.googleusercontent.com/pcsb/AEecphY9qdUSWT6j6LCg-Ir2p0Nj3UFYaLNaYJXBj-W1m5thKxqz7Yk0Yidver6yCHKm5vbGT2RxbN4988IyxpzZ0dfXz9nZ-X3m",
    screenshotUrl:
      "https://play-lh.googleusercontent.com/K1noKJMxqwAE-B3M8ejAuPYTKqayRKw9FK-Fe-uyPT2bEIYnvFq6TevTvGE9TTJmqWM0oldfw4hQ8tEUWyEoTg",
    screenshots: [
      {
        url: "https://play-lh.googleusercontent.com/K1noKJMxqwAE-B3M8ejAuPYTKqayRKw9FK-Fe-uyPT2bEIYnvFq6TevTvGE9TTJmqWM0oldfw4hQ8tEUWyEoTg",
        caption: "Instant 1D & 2D barcode scanning with zero ads",
      },
      {
        url: "https://play-lh.googleusercontent.com/Jk1ZIEiwUWDLRxWr5CkpvGx6ZZoSqDie2Qt44jNiQ2o2Xf6yc5DmBUF4cG1TyQOW7k43bBj_N9uZ4RUHOtiOUw",
        caption: "WiFi QR connect, Safe Browsing & batch CSV export",
      },
    ],
    accentColor: "#FB7185",
    highlights: ["5.0★ on Play", "Safe Browsing", "Batch Mode & CSV", "Offline Ready"],
    platforms: ["Android"],
    metrics: {
      downloadsLabel: "500+ installs",
      playRating: "5.0",
      playReviews: 47,
      baselineDownloads: 529,
    },
    links: {
      website: "https://crystalscan.pwhs.app",
      playStore: "https://play.google.com/store/apps/details?id=app.pwhs.crystalscan",
    },
  },
  {
    id: "bento-files",
    name: "Bento Files",
    tagline: "Rust-Powered ZIP, 7z & RAR Extractor + File Manager",
    description:
      "Fast, in-place archive extractor and modern file manager powered by a native Rust engine. Unpack huge ZIP, 7z, and RAR archives without running out of storage, personalize with 20+ icon packs, and browse cleanly with zero ads.",
    category: "File Manager • New Release",
    iconUrl:
      "https://play-lh.googleusercontent.com/pcsb/AEecphZrX_Oe1VilbahRmlXf5Q6Qur6y6vzsqKP80JZttH1UTm9aLw1r01zqjCNDwY_Pz5cgPYhBa-6-6X2DwQT34xpTGPlHK2PK",
    screenshotUrl:
      "https://play-lh.googleusercontent.com/pcsb/AEecphZznMvH0q3xM5LvzeXEndeyvQeKuasuBOC8fVWC7I4mOgO7UQ9rfAoPF9igwoCL0G8MpB1U3LL5nroHskvaRa6M6fav5sfY",
    screenshots: [
      {
        url: "https://play-lh.googleusercontent.com/pcsb/AEecphZznMvH0q3xM5LvzeXEndeyvQeKuasuBOC8fVWC7I4mOgO7UQ9rfAoPF9igwoCL0G8MpB1U3LL5nroHskvaRa6M6fav5sfY",
        caption: "In-place ZIP, 7z & RAR extraction powered by Rust",
      },
      {
        url: "https://play-lh.googleusercontent.com/pcsb/AEecphbxUmc3-_xXWNJWcis-XepO4jSfVw7Mhv1v7Ayjx69YKR9l67lg7Irog_jQJ-oGomFn2IjrbK4f7SYliWTRNeCE3ABOBMc",
        caption: "Clean, fast file manager with zero ads or clutter",
      },
      {
        url: "https://play-lh.googleusercontent.com/pcsb/AEecphZfiP5Gf1EGx-9zsiQv-yGp4zoWOJvfXIpIi-vLSRCSOeK9YW8yhgZ0Fsp7EPoUmOUe-GUdYJPWw0sPNK2epIY73gWUhwI",
        caption: "Customizable icon packs & large archive workflows",
      },
    ],
    accentColor: "#059669",
    highlights: ["Rust Engine", "In-Place Unpack", "ZIP · 7z · RAR", "Zero Ads"],
    platforms: ["Android"],
    metrics: {
      downloadsLabel: "New on Google Play",
      baselineDownloads: 7,
    },
    links: {
      website: "https://bentofiles.pwhs.app",
      playStore: "https://play.google.com/store/apps/details?id=app.pwhs.bentofiles",
    },
  },
];

export const ECOSYSTEM_TOOLS: EcosystemTool[] = [
  {
    name: "Universal AntiSplit",
    repoName: "universal-antisplit",
    description: "Fast, modern standalone APK merger & anti-split utility for Android.",
    language: "Kotlin",
    url: "https://github.com/pass-with-high-score/universal-antisplit",
    baselineStars: 52,
    tag: "Android Tool",
  },
  {
    name: "ANeko Skin Catalog",
    repoName: "Aneko-skin",
    description: "Open-source collection of 6,800+ hand-crafted pixel-art Shimeji skins (304K+ downloads).",
    language: "Kotlin",
    url: "https://github.com/pass-with-high-score/Aneko-skin",
    baselineStars: 248,
    tag: "304K+ Downloads",
  },
  {
    name: "BlockAds AI",
    repoName: "blockads-ai",
    description: "Open-source on-device AI domain classifier (ONNX + compact BTRE binary) for BlockAds.",
    language: "Python",
    url: "https://github.com/pass-with-high-score/blockads-ai",
    baselineStars: 7,
    tag: "On-Device ML",
  },
  {
    name: "Android Strings Manager",
    repoName: "android-strings-manager",
    description: "IntelliJ & Android Studio plugin for managing multi-locale res/values*/strings.xml.",
    language: "Kotlin",
    url: "https://github.com/pass-with-high-score/android-strings-manager",
    baselineStars: 5,
    tag: "IDE Plugin",
  },
];

export const VERIFIED_BASELINE = {
  githubStars: 6318,
  githubForks: 374,
  publicRepos: 63,
  githubAppDownloads: 429958,
  githubSkinDownloads: 304463,
  playStoreInstalls: 201275,
  izzyOnDroidYearly: 280857,
  totalDownloads: 1216553,
  monthlyActiveUsers: 100000,
  crashFreeRate: "99.4%",
  avgPlayRating: "4.8",
  totalPlayReviews: 1110,
};
