import { ThemeModeScript } from "flowbite-react";
import type { Metadata } from "next";
import { ThemeInit } from "../.flowbite-react/init";
import "./globals.css";
import { MySidebar } from "@/components/MySidebar";

// Personalizza i metadati del tuo sito
export const metadata: Metadata = {
  title: "coding-issue",
  description: "Qualcuno legge veramente la descrizione del sito?!?!?",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" suppressHydrationWarning>
      <head>
        <ThemeModeScript />
      </head>
      <body className="bg-gray-50 antialiased dark:bg-gray-900">
        <ThemeInit />

        {/* Wrapper Layout: Flex permette alla Sidebar e al Main di stare affiancati */}
        <div className="flex min-h-screen">
          {/* Sidebar: la posizioniamo fissa o con altezza piena */}
          <aside className="sticky top-0 h-screen">
            <MySidebar />
          </aside>

          {/* Contenuto Principale: flex-1 lo fa espandere per occupare tutto lo spazio restate */}
          <main className="flex-1 overflow-y-auto">{children}</main>
        </div>
      </body>
    </html>
  );
}
