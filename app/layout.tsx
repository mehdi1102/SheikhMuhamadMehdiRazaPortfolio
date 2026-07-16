import type { Metadata } from "next";
import "./globals.css";

const themeInitializer = `
  (function () {
    var theme;
    try {
      theme = localStorage.getItem("portfolio-theme:v1");
    } catch (error) {}
    if (theme !== "light" && theme !== "dark") {
      theme = window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    }
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  })();
`;

export const metadata: Metadata = {
  title: "Sheikh Muhammad Mehdi Raza | Computer Science Student",
  description:
    "Portfolio of Sheikh Muhammad Mehdi Raza, a Computer Science student building scalable software, AI-powered applications, and full-stack projects.",
  keywords: [
    "Sheikh Muhammad Mehdi Raza",
    "Computer Science Student",
    "AI ML Developer",
    "Full-Stack Developer",
    "Lahore",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitializer }} />
      </head>
      <body>{children}</body>
    </html>
  );
}