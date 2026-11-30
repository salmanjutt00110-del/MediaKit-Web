# MediaKit Gaming

3D-animated game distribution portal & creator upload vault powered by Next.js 16, Three.js, and Vercel Blob Storage.

## Features

- **Interactive 3D Arena UI**: WebGL Three.js hero backdrop, mouse-tracking 3D emblem pedestal, tilt-reactive game cards, and scroll-driven 3D section reveals.
- **Creator Upload Studio (`/admin`)**: Password-protected studio to upload cover artwork, multi-image screenshots, direct game packages (up to 5 GB via Vercel Blob client uploads) or external mirror links, and system requirements.
- **Clean Empty Vault State**: Ships with zero dummy games so every release is curated one by one.
- **Game Request Inbox**: Built-in visitor request & support pipeline connected to the studio inbox.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` for the public portal and `http://localhost:3000/admin` for the Creator Upload Studio.
