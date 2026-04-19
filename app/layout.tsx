import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "AI Employee Engagement Survey Analyzer",
  description: "Analyze employee engagement surveys with AI-powered NLP insights",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className="antialiased">{children}</body></html>;
}
