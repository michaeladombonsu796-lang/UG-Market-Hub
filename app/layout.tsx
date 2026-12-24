import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "UG Market Hub | Campus Marketplace",
  description: "Discover student businesses, shop locally and grow your campus business."
};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}