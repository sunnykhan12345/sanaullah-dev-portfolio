import './globals.css';

export const metadata = {
  title: 'Sana Ullah — MERN Stack Developer',
  description:
    'Portfolio of Sana Ullah, MERN Stack, React.js & Next.js Developer with 2+ years of experience building modern web experiences, SaaS dashboards, and client web applications.',
  keywords: [
    'Sana Ullah',
    'MERN Stack Developer',
    'React.js Developer',
    'Next.js Developer',
    'Frontend Developer',
    'Portfolio',
    'Pakistan',
  ],
  authors: [{ name: 'Sana Ullah' }],
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Inter+Tight:wght@100..900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
