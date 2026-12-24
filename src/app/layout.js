import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://mhnuk2007.tech"),

  title: {
    default: "Mohan Lal | Java Backend Engineer",
    template: "%s | Mohan Lal",
  },

  description:
      "Java Backend Engineer (Spring Boot, Jakarta EE) — 19 merged Eclipse/Jakarta EE PRs (Dec 2026), credited in GlassFish 8.0.5 release notes. Open to remote roles.",

  keywords: [
    "Mohan Lal",
    "mhnuk2007",
    "Enterprise Java Developer",
    "Java Developer",
    "Spring Boot Developer",
    "Spring Boot Engineer",
    "Java Backend Developer",
    "Java Microservices Developer",
    "Spring Framework",
    "Spring Security",
    "Jakarta EE",
    "Jakarta NoSQL",
    "Eclipse JNoSQL",
    "Microservices",
    "Distributed Systems",
    "Eclipse GlassFish",
    "REST APIs",
    "Docker",
    "PostgreSQL",
    "Open Source Contributor",
  ],

  authors: [
    {
      name: "Mohan Lal",
      url: "https://mhnuk2007.tech/",
    },
  ],

  creator: "Mohan Lal",
  publisher: "Mohan Lal",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mhnuk2007.tech/",
    title: "Mohan Lal | Java Backend Engineer",
    description:
        "Java Backend Engineer (Spring Boot, Jakarta EE) — 19 merged Eclipse/Jakarta EE PRs (Dec 2026), credited in GlassFish 8.0.5 release notes. Open to remote roles.",
    siteName: "Mohan Lal",
  },

  twitter: {
    card: "summary_large_image",
    title: "Mohan Lal | Java Backend Engineer",
    description:
        "Java Backend Engineer (Spring Boot, Jakarta EE) — 19 merged Eclipse/Jakarta EE PRs (Dec 2026), credited in GlassFish 8.0.5 release notes. Open to remote roles.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://mhnuk2007.tech/#person",
      name: "Mohan Lal",
      url: "https://mhnuk2007.tech/",
      image: "https://mhnuk2007.tech/myphoto.png",
      jobTitle: "Java Backend Engineer",
      sameAs: [
        "https://github.com/mhnuk2007",
        "https://www.linkedin.com/in/mhnuk2007/",
      ],
      knowsAbout: [
        "Java",
        "Spring Boot",
        "Jakarta EE",
        "Microservices",
    "Distributed Systems",
    "Eclipse GlassFish",
        "PostgreSQL",
        "Next.js",
        "Docker",
        "Open Source Software"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://mhnuk2007.tech/#website",
      url: "https://mhnuk2007.tech/",
      name: "Mohan Lal | Java Backend Engineer",
      publisher: {
        "@id": "https://mhnuk2007.tech/#person"
      }
    }
  ]
};

export default function RootLayout({ children }) {
  return (
      <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <meta name="google-site-verification" content="FnXRJrpYWUOKEGQf-TpANDLnT_0UfpmEku4nQHY3z8E" />
        <meta name="theme-color" content="#020617" />
        <link rel="icon" href="/favicon.ico" />

        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(jsonLd),
            }}
        />
      </head>

      <body
          className={`${inter.variable} ${jetbrainsMono.variable} bg-slate-950 text-slate-200`}
      >
      {children}
      </body>
      </html>
  );
}
