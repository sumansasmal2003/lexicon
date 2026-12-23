import type { Metadata, Viewport } from "next";
import { Hind_Siliguri, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/components/LanguageProvider";
import { GrammarMetaProvider } from "@/components/GrammarMetaProvider";
import { UserSyncProvider } from "@/components/UserSyncProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { TopProgressBar } from "@/components/TopProgressBar";
import { StudioToast } from "@/components/StudioToast";
import { ShortcutsModal } from "@/components/ShortcutsModal";
import { MobileTabBar } from "@/components/MobileTabBar";
import { PwaManager } from "@/components/PwaManager";
import { DeviceLinkListener } from "@/components/DeviceLinkListener";
import { getSiteUrl } from "@/lib/site-config";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bengali",
  display: "swap",
});

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("lexicon-theme-v3");var d=document.documentElement;if(t==="light"){d.classList.remove("dark");d.classList.add("light");d.style.colorScheme="light";}else{d.classList.remove("light");d.classList.add("dark");d.style.colorScheme="dark";}}catch(e){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "Lexicon — Complete English Grammar (English + বাংলা)",
    template: "%s | Lexicon",
  },
  description:
    "Step-by-step English grammar curriculum from absolute basics (Pre-A1) to advanced mastery (C2) with Bengali and English explanations, interactive labs, writing blueprints, mock tests, and textbooks.",
  openGraph: {
    type: "website",
    siteName: "Lexicon",
    title: "Lexicon — Complete English Grammar (English + বাংলা)",
    description:
      "7-stage, 60-chapter bilingual English grammar studio spanning Pre-A1 to C2 with interactive labs, writing guides, mock tests, and vector PDF export.",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lexicon — Complete English Grammar (English + বাংলা)",
    description:
      "7-stage, 60-chapter bilingual English grammar studio spanning Pre-A1 to C2.",
  },
  appleWebApp: {
    capable: true,
    title: "Lexicon",
    statusBarStyle: "black-translucent",
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#070707" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark ${jakarta.variable} ${hindSiliguri.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-screen flex-col font-sans">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <ThemeProvider>
          <LanguageProvider>
            <UserSyncProvider>
            <GrammarMetaProvider>
            <TopProgressBar />
            <Navbar />
            <div id="main-content" className="flex-1 outline-none" tabIndex={-1}>
              {children}
            </div>
            <Footer />
            <MobileTabBar />
            <ShortcutsModal />
            <DeviceLinkListener />
            <PwaManager />
            <StudioToast />
            </GrammarMetaProvider>
            </UserSyncProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
