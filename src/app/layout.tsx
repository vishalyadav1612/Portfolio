import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "../components/ThemeProvider";
import ParticleBackground from "../components/ParticleBackground";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vishal Yadav | AI Engineer & Data Analyst Portfolio",
  description: "Computer Science (Honours) student specializing in AI, Machine Learning, and Data Science. Experience in RAG, LangChain, Google Gemini, and Python predictive modeling.",
  keywords: [
    "AI Engineer", 
    "Data Analyst", 
    "Machine Learning Enthusiast", 
    "Vishal Yadav Portfolio", 
    "LangChain", 
    "RAG Developer", 
    "Python Developer Mumbai", 
    "Google Gemini API"
  ],
  authors: [{ name: "Vishal Yadav" }],
  creator: "Vishal Yadav",
  openGraph: {
    title: "Vishal Yadav | AI Engineer & Data Analyst Portfolio",
    description: "Personal portfolio of Vishal Yadav, showing machine learning models, RAG workflows, and SQL insights systems.",
    type: "website",
    locale: "en_IN",
    siteName: "Vishal Yadav Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vishal Yadav | AI Engineer Portfolio",
    description: "Computer Science honors student specializing in AI/ML & Data Science.",
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // JSON-LD Structured SEO Schema Data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Vishal Yadav",
    "jobTitle": "AI Engineer & Data Analyst",
    "url": "mailto:vishaldec108@gmail.com",
    "email": "vishaldec108@gmail.com",
    "telephone": "+91-9967957380",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Mumbai",
      "addressRegion": "Maharashtra",
      "addressCountry": "India"
    },
    "alumniOf": {
      "@type": "EducationalOrganization",
      "name": "Nagindas Khandwala College, Mumbai University"
    },
    "sameAs": [
      "https://github.com/vishaldec108",
      "https://linkedin.com/in/vishaldec108"
    ]
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Injecting Structured Metadata Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <ThemeProvider>
          {/* Interactive Particle Backdrop */}
          <ParticleBackground />

          {/* Sticky Navbar */}
          <Navbar />

          {/* Main Content Layout */}
          <div className="flex-grow">
            {children}
          </div>

          {/* Footer Component */}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
