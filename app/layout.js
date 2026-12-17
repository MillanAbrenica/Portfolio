import "./globals.css";
import localFont from "next/font/local";

// Self-hosted fonts: no external requests, so nothing can block rendering.
const display = localFont({
  src: "./fonts/sora-latin.woff2",
  weight: "400 700",
  style: "normal",
  display: "swap",
  variable: "--font-display",
  fallback: ["Segoe UI", "system-ui", "sans-serif"],
});

const body = localFont({
  src: "./fonts/manrope-latin.woff2",
  weight: "400 700",
  style: "normal",
  display: "swap",
  variable: "--font-body",
  fallback: ["Segoe UI", "system-ui", "sans-serif"],
});

const mono = localFont({
  src: "./fonts/jetbrains-mono-latin.woff2",
  weight: "400 600",
  style: "normal",
  display: "swap",
  variable: "--font-mono",
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
});

export const metadata = {
  title: "Mac Millan Abrenica — Portfolio",
  description: "BSIT Business Analytics student. Database design, web development, and reporting dashboards.",
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2f4f9" },
    { media: "(prefers-color-scheme: dark)", color: "#070b15" },
  ],
};

// Runs before paint so there is no light/dark flash.
const themeScript = `try{var q=new URLSearchParams(location.search).get('theme');var t=q||localStorage.getItem('theme');if(!t)t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <div className="backdrop" aria-hidden="true">
          <i className="glow glow-a" />
          <i className="glow glow-b" />
          <i className="spot" />
          <i className="grid" />
        </div>
        {children}
      </body>
    </html>
  );
}
