import React from 'react';
import { Bot } from 'lucide-react';

export const socialLinks = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/share/1AzGRRcEB7/',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="w-5 h-5 fill-current">
        <path d="M13.5 22v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5H16V5a22 22 0 0 0-2.2-.1c-2.2 0-3.7 1.3-3.7 3.8V12H7.8v3h2.3v7h3.4z" />
      </svg>
    ),
  },
  {
    name: 'TikTok',
    href: 'https://www.tiktok.com/@tmsmuhammadcampus1?_r=1&_t=ZS-96AZhHeBqCL',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="w-5 h-5 fill-current">
        <path d="M16.7 3c.3 1.7 1.5 3 3.3 3.3v2.9c-1.5.1-2.8-.3-4-.9v5.2c0 3.1-2.5 5.6-5.6 5.6S4.8 16.6 4.8 13.5s2.5-5.6 5.6-5.6c.2 0 .5 0 .7.1v3c-.2 0-.5-.1-.7-.1a2.6 2.6 0 1 0 2.6 2.6V3h3.7z" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com/@tmsschooling1979?si=mT_fBGOExX54sMHE',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="w-5 h-5 fill-current">
        <path d="M21.6 8.1s-.2-1.4-.8-2c-.8-.9-1.7-.9-2.1-1C15.7 5 12 5 12 5s-3.7 0-6.7.1c-.4 0-1.3.1-2.1 1-.6.6-.8 2-.8 2S2 9.7 2 11.3v1.4c0 1.6.4 3.2.4 3.2s.2 1.4.8 2c.8.9 1.9.8 2.4 1C7.7 19 12 19 12 19s3.7 0 6.7-.1c.4 0 1.3-.1 2.1-1 .6-.6.8-2 .8-2s.4-1.6.4-3.2v-1.4c0-1.6-.4-3.2-.4-3.2zM9.7 14.4V9.6l5 2.4-5 2.4z" />
      </svg>
    ),
  },
];

export const androidDownloadCard = {
  title: 'Download for Android Direct',
  badge: 'Android App Package',
  description:
    'A clean Android direct download for fast installation, app-style launch, and simple access from your device.',
  buttonLabel: 'Download for Android Direct',
  installLabel: 'Install for Android',
  accent: 'from-emerald-500/20 to-emerald-700/15',
  icon: Bot,
};
