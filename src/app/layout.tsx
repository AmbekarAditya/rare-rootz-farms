import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rare Rootz Farm | B2B Farm-to-Kitchen Exotic & Indian Produce Supply",
  description:
    "Dawn-harvested exotic vegetables, live microgreens, hydroponic leafy greens, and graded Indian staples delivered before morning prep for hotels, restaurants, and cafés.",
  icons: {
    icon: "./rare-rootz-badge.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@700;800&display=swap"
          rel="stylesheet"
        />
        <style>{`
          :root {
            --font-jakarta: 'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif;
            --font-inter: 'Inter', system-ui, -apple-system, sans-serif;
          }
        `}</style>
      </head>
      <body className="font-sans bg-[#F6F6F6] text-[#0A0A0A] min-h-screen selection:bg-[#FF52C1] selection:text-[#0A0A0A]">
        {children}
      </body>
    </html>
  );
}
