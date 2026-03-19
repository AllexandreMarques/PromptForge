import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { AuthProvider } from "@/context/AuthContext";
import { ToastProvider } from "@/context/ToastContext";

import { UsageProvider } from "@/context/UsageContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "PromptForge — Visual AI Prompt Builder",
  description:
    "Build high-quality AI prompts using a visual configurator. Craft, refine, and export production-ready prompts for any project.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}>
        <AuthProvider>
          <UsageProvider>
            <ToastProvider>
              <ThemeProvider>
                {children}
              </ThemeProvider>
            </ToastProvider>
          </UsageProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

