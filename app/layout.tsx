import type { Metadata } from "next";
import { LanguageProvider } from "@/lib/useLanguage";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "4ever After",
  description: "A new way to give",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
