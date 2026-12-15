import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
 title:"Smart Finds — Useful discoveries for everyday life",
 description:"Discover practical products, clever gadgets and everyday ideas worth knowing about."
};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en"><body>{children}</body></html>;
}
