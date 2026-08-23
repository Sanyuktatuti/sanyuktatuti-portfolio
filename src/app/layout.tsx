import type { Metadata } from "next";
import { Space_Grotesk, Raleway, Inter } from "next/font/google";
import "./globals.css";
import "react-vertical-timeline-component/style.min.css";
import { ThemeProvider } from "@/contexts/ThemeContext";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
});

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-raleway",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Sanyukta Tuti | Generative AI Engineer & MS CS @ NYU",
  description:
    "Generative AI Engineer at Pandita AI and MS CS candidate at NYU, working on LLMs, agentic systems, and robotics research, with publications at ICANN 2026 and WACV 2027.",
  keywords: [
    "Sanyukta Tuti",
    "Generative AI",
    "Machine Learning",
    "Deep Learning",
    "Agentic AI",
    "LLM Fine-Tuning",
    "Computer Vision",
    "Robotics",
    "NYU",
    "Pandita AI",
    "Python",
    "PyTorch",
    "TensorFlow",
    "Langchain/LangGraph",
  ],
  authors: [{ name: "Sanyukta Tuti" }],
  creator: "Sanyukta Tuti",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sanyuktatuti.com", // replace with your custom domain or vercel URL
    title: "Sanyukta Tuti | Generative AI Engineer & MS CS @ NYU",
    description:
      "Portfolio of Sanyukta Tuti — Generative AI Engineer at Pandita AI and MS CS candidate at NYU, working on LLMs, agentic systems, and robotics research.",
    siteName: "Sanyukta Tuti Portfolio",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${spaceGrotesk.variable} ${raleway.variable} ${inter.variable} font-sans`}
      >
        <ThemeProvider>
          <main className="relative min-h-screen bg-[#030014] overflow-hidden">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
