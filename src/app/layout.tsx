import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Toaster } from "sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://beta.mangotalk.com"),
  title: {
    default: "MangoTalk | Conversas em tempo real",
    template: "%s | MangoTalk",
  },
  description: "Conversa com amigos, cria salas e partilha mensagens em tempo real com o MangoTalk.",
  applicationName: "MangoTalk",
  openGraph: {
    type: "website",
    locale: "pt_PT",
    url: "/",
    siteName: "MangoTalk",
    title: "MangoTalk | Conversas em tempo real",
    description: "Conversa com amigos, cria salas e partilha mensagens em tempo real.",
    images: [{ url: "/logo.png", width: 512, height: 512, alt: "MangoTalk" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "MangoTalk | Conversas em tempo real",
    description: "Conversa com amigos, cria salas e partilha mensagens em tempo real.",
    images: ["/logo.png"],
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground h-f`}
      >
        <Providers>
          {children}
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
