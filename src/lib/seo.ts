import type { GameGenre, GameItem, GamePlatform } from './types';

export const SITE_URL =
  process.env.NEXT_PUBLIC_APP_URL?.replace(/\/+$/, '') || 'https://mediakit.website';

export const SITE_NAME = 'MediaKit Gaming';

export interface PlatformSeoMeta {
  slug: string;
  platform: GamePlatform;
  name: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  installTip: string;
  keywords: string[];
}

export const PLATFORM_SEO_MAP: PlatformSeoMeta[] = [
  {
    slug: 'pc-games',
    platform: 'PC',
    name: 'PC Windows Games',
    title: 'Free PC Games Download — Verified Windows Builds | MediaKit Gaming',
    description:
      'Browse and download curated PC Windows games with verified hardware requirements, screenshots, version tags, and fast direct links on MediaKit Gaming.',
    h1: 'PC Windows Games Store',
    intro:
      'Explore curated Windows x64 installers and compressed builds with complete OS, CPU, RAM, GPU, and storage specifications.',
    installTip:
      'Verify minimum GPU/RAM specs on the game listing, download the verified archive or installer, extract cleanly, and launch the setup executable.',
    keywords: ['pc games download', 'windows games', 'free pc games', 'direct pc game downloads'],
  },
  {
    slug: 'android-apk-games',
    platform: 'Android',
    name: 'Android APK Games',
    title: 'Android APK Games Download — Clean Mobile Releases | MediaKit Gaming',
    description:
      'Download curated Android APK and OBB game releases with version tracking, device specs, and fast direct servers on MediaKit Gaming.',
    h1: 'Android APK Games',
    intro:
      'Discover mobile-ready Android APK packages with transparent version tags, file sizes, and clean direct downloads.',
    installTip:
      'Download the APK directly to your Android device, allow installation from your browser in Settings if prompted, and launch.',
    keywords: ['android apk games', 'mobile games download', 'apk game store', 'android game releases'],
  },
  {
    slug: 'macos-games',
    platform: 'macOS',
    name: 'macOS Games',
    title: 'macOS Games Download — Apple Silicon & Intel Builds | MediaKit Gaming',
    description:
      'Download native macOS DMG and universal game builds curated with Apple Silicon compatibility notes on MediaKit Gaming.',
    h1: 'macOS Games',
    intro:
      'Curated DMG packages and native macOS builds tested for modern Apple Silicon and Intel Macs.',
    installTip:
      'Open the downloaded DMG package, drag the game bundle into Applications, and check Apple Silicon / Rosetta notes on the listing.',
    keywords: ['mac games download', 'macos games', 'apple silicon games'],
  },
  {
    slug: 'linux-games',
    platform: 'Linux',
    name: 'Linux Games',
    title: 'Linux Games Download — AppImage & Native Builds | MediaKit Gaming',
    description:
      'Download native Linux games, AppImage releases, and compressed tarballs curated for desktop Linux players on MediaKit Gaming.',
    h1: 'Linux Native Games',
    intro:
      'Native Linux packages, AppImages, and portable archives built for Ubuntu, Arch, Fedora, and SteamOS.',
    installTip:
      'Mark AppImage binaries executable (chmod +x) or extract the native archive and run the launch script.',
    keywords: ['linux games download', 'appimage games', 'native linux games'],
  },
  {
    slug: 'web-games',
    platform: 'Web',
    name: 'Browser & WebGL Games',
    title: 'Browser & WebGL Games — Instant Play & Offline Bundles | MediaKit Gaming',
    description:
      'Discover lightweight HTML5 and WebGL games available for direct download or browser launch on MediaKit Gaming.',
    h1: 'Browser & WebGL Games',
    intro:
      'Lightweight HTML5 and WebGL experiences crafted for instant loading and low-spec devices.',
    installTip:
      'Follow the listing launch instructions or download the portable HTML5 bundle for local play.',
    keywords: ['webgl games', 'html5 games download', 'browser games'],
  },
  {
    slug: 'game-mods',
    platform: 'Mods',
    name: 'Game Mods & Add-Ons',
    title: 'Game Mods, Texture Packs & Add-Ons Download | MediaKit Gaming',
    description:
      'Download curated game mods, HD texture packs, shaders, and custom expansions with clear version compatibility on MediaKit Gaming.',
    h1: 'Mods, Packs & Add-Ons',
    intro:
      'Community mods, shader presets, and expansion packs organized with clear base-game version compatibility.',
    installTip:
      'Always match the mod version with your installed base game and back up save files before applying custom packs.',
    keywords: ['game mods download', 'texture packs', 'custom game addons'],
  },
];

export interface GenreSeoMeta {
  slug: string;
  genre: GameGenre;
  title: string;
  description: string;
  h1: string;
}

export const GENRE_SEO_MAP: GenreSeoMeta[] = [
  {
    slug: 'action',
    genre: 'Action',
    title: 'Action Games Download — PC & Android | MediaKit Gaming',
    description: 'Explore high-octane action games for PC and mobile on MediaKit Gaming.',
    h1: 'Action Games',
  },
  {
    slug: 'adventure',
    genre: 'Adventure',
    title: 'Adventure Games Download — Story & Exploration | MediaKit Gaming',
    description: 'Browse story-driven adventure games with verified downloads on MediaKit Gaming.',
    h1: 'Adventure Games',
  },
  {
    slug: 'rpg',
    genre: 'RPG',
    title: 'RPG Games Download — Role-Playing Releases | MediaKit Gaming',
    description: 'Discover open-world and tactical RPG titles for PC and Android on MediaKit Gaming.',
    h1: 'Role-Playing (RPG) Games',
  },
  {
    slug: 'fps-shooter',
    genre: 'FPS / Shooter',
    title: 'FPS & Shooter Games Download | MediaKit Gaming',
    description: 'Browse tactical FPS and third-person shooter releases on MediaKit Gaming.',
    h1: 'FPS & Shooter Games',
  },
  {
    slug: 'racing',
    genre: 'Racing',
    title: 'Racing Games Download — Sim & Arcade Motorsport | MediaKit Gaming',
    description: 'Download arcade and simulation racing games on MediaKit Gaming.',
    h1: 'Racing Games',
  },
  {
    slug: 'sports',
    genre: 'Sports',
    title: 'Sports Games Download — Football, Cricket & More | MediaKit Gaming',
    description: 'Explore sports titles and athletic simulators on MediaKit Gaming.',
    h1: 'Sports Games',
  },
  {
    slug: 'strategy',
    genre: 'Strategy',
    title: 'Strategy Games Download — RTS & Tactics | MediaKit Gaming',
    description: 'Download real-time and turn-based strategy games on MediaKit Gaming.',
    h1: 'Strategy Games',
  },
  {
    slug: 'horror',
    genre: 'Horror',
    title: 'Horror Games Download — Survival & Indie Horror | MediaKit Gaming',
    description: 'Browse atmospheric survival horror games on MediaKit Gaming.',
    h1: 'Horror Games',
  },
  {
    slug: 'simulation',
    genre: 'Simulation',
    title: 'Simulation Games Download — Life, City & Flight Sims | MediaKit Gaming',
    description: 'Discover realistic simulation games for PC and mobile on MediaKit Gaming.',
    h1: 'Simulation Games',
  },
  {
    slug: 'indie',
    genre: 'Indie',
    title: 'Indie Games Download — Curated Independent Releases | MediaKit Gaming',
    description: 'Support and download standout indie games on MediaKit Gaming.',
    h1: 'Indie Games',
  },
  {
    slug: 'arcade',
    genre: 'Arcade',
    title: 'Arcade Games Download — Fast Pick-Up-And-Play | MediaKit Gaming',
    description: 'Download classic and modern arcade games on MediaKit Gaming.',
    h1: 'Arcade Games',
  },
];

export function findPlatformSeo(slugOrPlatform: string): PlatformSeoMeta | undefined {
  const lower = slugOrPlatform.toLowerCase();
  return PLATFORM_SEO_MAP.find(
    (p) => p.slug === lower || p.platform.toLowerCase() === lower
  );
}

export function findGenreSeo(slugOrGenre: string): GenreSeoMeta | undefined {
  const lower = slugOrGenre.toLowerCase();
  return GENRE_SEO_MAP.find(
    (g) => g.slug === lower || g.genre.toLowerCase() === lower
  );
}

export function getPlatformSlug(platform: GamePlatform): string {
  return (
    PLATFORM_SEO_MAP.find((p) => p.platform === platform)?.slug || 'pc-games'
  );
}

export function getGenreSlug(genre: GameGenre): string {
  return GENRE_SEO_MAP.find((g) => g.genre === genre)?.slug || 'action';
}

export function buildWebsiteOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        description:
          'Play Store style curated gaming portal for PC, Android APK, macOS, Linux, WebGL, and Mods with direct fast downloads.',
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: `${SITE_URL}/?q={search_term_string}#store-catalog`,
          },
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/logo.png`,
          width: 912,
          height: 707,
        },
      },
    ],
  };
}

export function buildStorefrontCollectionSchema(games: GameItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${SITE_URL}/#collection`,
    name: 'MediaKit Gaming Store — Games, APKs & Direct Downloads',
    url: `${SITE_URL}/`,
    description:
      'Browse verified PC Windows games, Android APKs, macOS, Linux, WebGL titles, and community mods on MediaKit Gaming.',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: games.length,
      itemListElement: games.slice(0, 24).map((g, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${SITE_URL}/games/${g.slug}`,
        name: g.title,
      })),
    },
  };
}

export function buildGameDetailSchema(game: GameItem) {
  const absoluteCover = game.coverImage.startsWith('http')
    ? game.coverImage
    : `${SITE_URL}${game.coverImage.startsWith('/') ? '' : '/'}${game.coverImage}`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['VideoGame', 'SoftwareApplication'],
        '@id': `${SITE_URL}/games/${game.slug}#game`,
        name: game.title,
        description: game.tagline || game.description.slice(0, 160),
        url: `${SITE_URL}/games/${game.slug}`,
        image: absoluteCover,
        applicationCategory: 'Game',
        operatingSystem: game.platform,
        softwareVersion: game.version,
        fileSize: game.fileSize,
        genre: game.genre,
        datePublished: game.createdAt,
        dateModified: game.updatedAt,
        author: {
          '@type': 'Organization',
          name: game.developer,
        },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
        },
        interactionStatistic: {
          '@type': 'InteractionCounter',
          interactionType: 'https://schema.org/DownloadAction',
          userInteractionCount: game.downloadsCount,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: game.platform,
            item: `${SITE_URL}/platforms/${getPlatformSlug(game.platform)}`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: game.title,
            item: `${SITE_URL}/games/${game.slug}`,
          },
        ],
      },
    ],
  };
}

export function buildBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export const STORE_FAQS = [
  {
    q: 'How do I download a game from MediaKit Gaming?',
    a: 'Open any game card inside the store to inspect screenshots, version, and hardware requirements, then click Download. Direct CDN builds begin immediately and mirror links open in a clean tab.',
  },
  {
    q: 'How are new games and APKs uploaded to the store?',
    a: 'Use the Creator Upload Studio (/admin) to upload cover art, gameplay screenshots, direct build packages (up to 5 GB), or external mirrors along with system requirements.',
  },
  {
    q: 'Are downloads free of popup ads and fake links?',
    a: 'Yes. Every Download button connects directly to the verified build or listed mirror without countdown traps or adware redirects.',
  },
  {
    q: 'Which platforms are supported?',
    a: 'MediaKit Gaming supports Windows PC, Android APK, macOS, Linux, Browser/WebGL, and custom Mods.',
  },
  {
    q: 'Can visitors request a specific game title?',
    a: 'Yes — submit the game title and platform in the Request Terminal and it routes straight to the Creator Studio inbox.',
  },
];

export function buildFaqSchema(faqs: Array<{ q: string; a: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}
