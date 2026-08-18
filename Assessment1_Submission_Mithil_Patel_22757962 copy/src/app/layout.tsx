import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Shell from "@/components/Shell";

export const metadata: Metadata = { title: "Phoneme Classroom Builder", description: "Frontend builder for phoneme-based Wordle and Word Search classroom activities" };
export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="en"><body><ThemeProvider><Shell>{children}</Shell></ThemeProvider></body></html>;
}
