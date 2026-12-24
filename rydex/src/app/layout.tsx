import type { Metadata } from "next";
import type React from "react";
import { Geist, Geist_Mono } from "next/font/google";
// @ts-ignore: Next.js provides type handling for global CSS imports.
import "./globals.css";
import StoreProvider from "@/redux/StoreProvider";
import InitUser from "@/initUser";
import Provider from "@/Provider";
import AuthRouteGuard from "@/components/auth/AuthRouteGuard";
import { ToastProvider } from "@/contexts/ToastContext";
import { Toaster } from "@/components/ui/Toaster";
import GlobalApiErrorHandler from "@/components/GlobalApiErrorHandler";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RYDEX - Smart Vehicle Booking Platform",
  description: "RYDEX ek modern multi-vendor vehicle booking platform hai jahan users aasaani se cars, bikes aur commercial vehicles book kar sakte hain. Secure login, verified owners aur transparent pricing ke saath RYDEX mobility ko simple aur reliable banata hai.",
  icons: {
    icon: "/logo.png", // Replace with your actual icon file name in the public folder
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
          integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
          crossOrigin=""
        />
      </head>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white w-full min-h-screen`}
      >
<ToastProvider>
        <Toaster />
        <StoreProvider>
          <Provider>
            <GlobalApiErrorHandler />
            <InitUser />
            <AuthRouteGuard>{children}</AuthRouteGuard>
          </Provider>
        </StoreProvider>
      </ToastProvider>
      </body>
    </html>
  );
}
