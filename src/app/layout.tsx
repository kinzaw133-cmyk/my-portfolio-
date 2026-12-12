import type { Metadata } from "next";
import "./globals.css";
import { me } from "@/lib/data";
import Chatbot from "@/components/Chatbot";

export const metadata: Metadata = {
  title: `${me.name} | Full-Stack Developer & AI Enthusiast`,
  description: me.about,
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', saved);
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@500;600;700&family=Rubik:wght@300;400;500;600;700&family=Sacramento&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased min-h-screen">
        {children}
        <Chatbot />
      </body>
    </html>
  );
}
