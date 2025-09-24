import type { Metadata } from "next";
import { Rajdhani } from "next/font/google";
import "./globals.css";
import Responsive from "@/components/Home/Navbar/Responsive";
import Provider from "@/components/HOC/Provider";
import Footer from "@/components/Home/Footer/Footer";
import ScrollToTop from "@/components/Helper/ScrollToTop";


const font= Rajdhani({
  weight:['300','400','500','600','700'],
  subsets:['latin']
})

export const metadata: Metadata = {
  title: "HelpHub",
  description: "Software solution best for busines",
  icons: {
  icon: "/logo.svg",
}
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${font.className} antialiased`}
      >
        <Provider>
          <Responsive />
          {children}
          <Footer />
          <ScrollToTop />
        </Provider>
      </body>
    </html>
  );
}
