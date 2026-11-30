import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'MediaKit Gaming — Next-Gen Game Vault',
    short_name: 'MediaKit Gaming',
    description:
      'Discover, inspect, and download verified PC, Android, macOS, Linux, and indie games directly on MediaKit Gaming.',
    start_url: '/',
    display: 'standalone',
    background_color: '#050914',
    theme_color: '#050914',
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
