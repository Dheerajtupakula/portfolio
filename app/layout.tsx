import type { Metadata, Viewport } from "next";
import "./globals.css";
import { profile } from "@/lib/data";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const description =
  "Full stack developer in Hyderabad building production web and mobile products with Next.js, React Native and Node.js.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${profile.name} · ${profile.title}`, template: `%s · ${profile.name}` },
  description,
  keywords: ["Full Stack Developer", "Next.js", "React Native", "Node.js", "MySQL", "Hyderabad", profile.name],
  authors: [{ name: profile.name }],
  openGraph: { title: `${profile.name} · ${profile.title}`, description, type: "website", locale: "en_IN", siteName: profile.name },
  twitter: { card: "summary", title: `${profile.name} · ${profile.title}`, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#0a0a0c", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    email: profile.email,
    address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressRegion: "Telangana", addressCountry: "IN" },
    worksFor: { "@type": "Organization", name: "Ravulapati TecHub Pvt. Ltd" },
  };
  return (
    <html lang="en">
      <body>
        <a href="#about" className="sr-only z-[60] rounded-full bg-ink px-4 py-2 text-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
