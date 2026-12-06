import { Inter, Space_Grotesk, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata = {
  title: {
    default: "Resume Builder",
    template: "%s | Resume Builder",
  },
  description:
    "Build a clean, ATS-friendly resume and check your ATS score.",
  keywords: [
    "resume builder",
    "ATS checker",
    "ATS resume score",
    "CV builder",
  ],
  authors: [{ name: "Resume Builder" }],
  creator: "Resume Builder",
  publisher: "Resume Builder",
  openGraph: {
    title: "Resume Builder",
    description:
      "Build a clean, ATS-friendly resume and check your ATS score.",
    siteName: "Resume Builder",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Resume Builder",
    description:
      "Build a clean, ATS-friendly resume and check your ATS score.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/logo.png", sizes: "any" },
    ],
    apple: [{ url: "/logo.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }) {
  return (
    <html 
      lang="en" 
      className={`${inter.variable} ${spaceGrotesk.variable} ${outfit.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Preconnect to external resources */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* Theme color for mobile browsers */}
        <meta name="theme-color" content="#09090b" />
        <meta name="color-scheme" content="dark" />
        
        {/* Viewport settings */}
        <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
        
        {/* Apple Touch Icon */}
        <link rel="apple-touch-icon" href="/logo.png" />
        
        {/* PWA manifest */}
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className="min-h-full flex flex-col bg-[#09090b] text-zinc-100 text-base font-sans antialiased selection:bg-zinc-200 selection:text-zinc-900">
        {children}
      </body>
    </html>
  );
}