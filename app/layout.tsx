import type { Metadata } from "next";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "SciML Research | Prathamesh Dinesh Joshi",
  description:
    "Scientific Machine Learning research by Prathamesh Dinesh Joshi. Exploring physics-informed neural networks, universal differential equations, and neural ODEs across biophysics, epidemiology, climate science, and cybersecurity.",
  keywords: [
    "Scientific Machine Learning",
    "SciML",
    "Physics-Informed Neural Networks",
    "PINNs",
    "Neural ODEs",
    "Universal Differential Equations",
    "UDE",
    "Vizuara AI Labs",
    "Prathamesh Joshi",
  ],
  icons: {
    icon: "/favicon.ico",
    apple: "/vizuara-logo.png",
  },
  openGraph: {
    title: "SciML Research | Prathamesh Dinesh Joshi",
    description:
      "Scientific Machine Learning research exploring hybrid physics-informed and data-driven approaches across diverse domains.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
