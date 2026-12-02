import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'MediaKit Gaming — Game Store & APK Vault',
    short_name: 'MediaKit Gaming',
    description:
      'Discover and download verified PC Windows games, Android APKs, macOS, Linux, and mods on MediaKit Gaming.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#01875f',
    icons: [
      {
        src: '/favicon.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/logo.png',
        sizes: '912x707',
        type: 'image/png',
      },
    ],
  };
}
