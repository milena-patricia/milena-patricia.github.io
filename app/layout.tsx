import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { Header } from "@/components/header";
import { Ext } from "@/components/ui";
import { site } from "@/content/site";
import "./globals.css";

const font = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-main", display: "swap" });

export const metadata: Metadata = { metadataBase: new URL(site.url), authors: [{ name: site.name }] };
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0a0f1e" };

const theme = `try{var t=localStorage.getItem("theme");if(t==="light")document.documentElement.dataset.theme=t}catch(e){}`;

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" data-theme="dark" className={font.variable} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: theme }} /></head>
      <body className="flex min-h-dvh flex-col font-sans antialiased">
        <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-30 focus:rounded-lg focus:bg-btn focus:px-4 focus:py-2 focus:text-btn-ink">Aller au contenu</a>
        <Header />
        <main id="contenu" className="flex-1">{children}</main>
        <footer className="border-t border-line">
          <div className="wrap flex flex-col gap-3 py-8 text-soft sm:flex-row sm:items-center sm:justify-between">
            <p>{site.name}</p>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {site.linkedin && <Ext href={site.linkedin}>LinkedIn</Ext>}
              {site.github && <Ext href={site.github}>GitHub</Ext>}
              {site.email && <a href={`mailto:${site.email}`} className="link">E-mail</a>}
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
