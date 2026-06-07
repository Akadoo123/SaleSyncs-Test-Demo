import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/components/AppProvider";
import { Toasts } from "@/components/layout/Toasts";
import { DemoGuide } from "@/components/demo/DemoGuide";

export const metadata: Metadata = {
  title: "SaleSyncs — B2B2C AI Revenue OS",
  description:
    "From partner data to AI action, field execution, B2C sell-out, and revenue recovery. Clickable booth demo.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <AppProvider>
          {children}
          <Toasts />
          <DemoGuide />
        </AppProvider>
      </body>
    </html>
  );
}
