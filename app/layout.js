import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata = {
  title: "NeuralPath | AI Education Platform",
  description: "Master Artificial Intelligence from basic concepts to advanced Deep Learning.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} antialiased h-full`}>
      <body className="min-h-full flex flex-col">
        {/* Main Content */}
        <main className="flex-grow">
          {children}
        </main>

        {/* Footer */}
        <footer className="glass-panel rounded-none border-x-0 border-b-0 py-8 text-center text-gray-400 text-sm mt-20">
          <p>&copy; {new Date().getFullYear()} NeuralPath. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
