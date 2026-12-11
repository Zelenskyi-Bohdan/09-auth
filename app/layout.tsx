import type { Metadata } from "next";
import { Roboto } from 'next/font/google';
import './globals.css';
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import TanStackProvider from "@/components/TanStackProvider/TanStackProvider";
import AuthProvider from '../components/AuthProvider/AuthProvider';

export const metadata: Metadata = {
  title: "NoteHub",
  description: "The app provides a clean interface for writing, editing, and browsing notes. With support for keyword search and structured organization, NoteHub offers a streamlined experience for anyone who values clarity and productivity.",
  openGraph: {
      title: `NoteHub`,
      description: "The app provides a clean interface for writing, editing, and browsing notes. With support for keyword search and structured organization, NoteHub offers a streamlined experience for anyone who values clarity and productivity.",
      url: `https://notehub.com/`,
      siteName: 'NoteHub',
      images: [
        {
          url: 'https://ac.goit.global/fullstack/react/notehub-og-meta.jpg',
          width: 1200,
          height: 630,
          alt: "The app provides a clean interface for writing, editing, and browsing notes.",
        },
      ],
      type: 'website',
    },
};

const roboto = Roboto({
  subsets: ['latin'], 
  weight: ['400', '700'],
  variable: '--font-roboto', 
  display: 'swap', 
});

export default function RootLayout({
  children,
  modal
}: Readonly<{
  children: React.ReactNode;
  modal: React.ReactNode;
}>) {
  return (
    <html lang="en">
          <body className={roboto.variable}>
              <TanStackProvider>
                <AuthProvider>
                  <Header />  
                    <main>{children}</main>
                    {modal}
                  <Footer /> 
              </AuthProvider>
            </TanStackProvider>      
      </body>
    </html>
  );
};