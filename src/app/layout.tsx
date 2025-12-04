import type { Metadata } from "next";
// import { Ubuntu } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Providers } from "@/components/Providers";

// const ubuntu = Ubuntu({
//   variable: "--font-ubuntu",
//   subsets: ["latin"],
//   weight: ["300", "400", "500", "700"],
// });

export const metadata: Metadata = {
  title: "Rekosentra Research & Consultancy",
  description: "Contextual Intelligence for Indonesia. Humanizing Data through Grounded Ethnography.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`antialiased flex flex-col min-h-screen font-sans`}
      >
        <Providers>
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
