import { Geist, Geist_Mono } from "next/font/google";


import Footer from "../(publice)/component/footer"

import Header from "../(publice)/component/header"
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "MediCare | Healthcare Solutions",
  description:
    "Discover quality healthcare products, medicines and trusted healthcare solutions at MediCare.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white font-sans text-gray-800">

        <Header />
        {children}

        <Footer/>
      </body>
    </html>
  );
}