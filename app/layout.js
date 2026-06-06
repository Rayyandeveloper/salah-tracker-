import { Poppins } from "next/font/google";
import { QazaProvider } from "./context/QazaContext";
import AppShell from "@/components/layout/AppShell";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata = {
  title: "SalahTracker - Smart Prayer Tracking",
  description: "Track your daily prayers, build streaks, and stay consistent with your Salah.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`}>
      <body className={`${poppins.className} min-h-full`}>
        <QazaProvider>
          <AppShell>{children}</AppShell>
        </QazaProvider>
      </body>
    </html>
  );
}
