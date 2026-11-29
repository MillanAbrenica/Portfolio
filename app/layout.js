import "./globals.css";

export const metadata = {
  title: "Mac Millan Abrenica — Portfolio",
  description: "BSIT Business Analytics student. Database design, web development, and reporting dashboards.",
};

// Runs before paint so there is no light/dark flash.
const themeScript = `try{var q=new URLSearchParams(location.search).get('theme');var t=q||localStorage.getItem('theme');if(!t)t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <div className="aurora" aria-hidden><i /><i /><i /><i /></div>
        <div className="grain" aria-hidden />
        {children}
      </body>
    </html>
  );
}
