import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { AppProviders } from "@/theme/AppProviders";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-en",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Gym Management",
  description: "Client-side gym management dashboard",
};

const themeInitScript = `(function(){try{var r=document.documentElement;var raw=localStorage.getItem("gym-management-data");if(!raw)return;var data=JSON.parse(raw);var theme=data&&data.settings&&data.settings.theme;var language=data&&data.settings&&data.settings.language;if(theme==="dark")r.classList.add("dark");if(language==="en"){r.setAttribute("dir","ltr");r.setAttribute("lang","en");}else{r.setAttribute("dir","rtl");r.setAttribute("lang","fa");}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={plusJakarta.variable}
      suppressHydrationWarning
    >
      <head>
        <link
          rel="preload"
          href="/font/Kalameh-Regular.ttf"
          as="font"
          type="font/ttf"
          crossOrigin="anonymous"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased">
        <div id="app-boot-loader" aria-live="polite" aria-busy="true">
          <div className="app-loading-mark" aria-hidden>
            F
          </div>
          <div className="boot-text">
            <p className="boot-title">
              <span className="boot-fa">مدیریت باشگاه</span>
              <span className="boot-en">Gym Management</span>
            </p>
            <p className="boot-subtitle">
              <span className="boot-fa">در حال بارگذاری...</span>
              <span className="boot-en">Loading...</span>
            </p>
          </div>
          <div className="app-loading-spinner" aria-hidden />
        </div>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
