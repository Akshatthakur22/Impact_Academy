import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "Impact Academy — Fitness Management System",
  description: "A role-based, scalable web platform for managing students, coaches, attendance, and payments for fitness academies.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased font-sans">
        <AuthProvider>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: '#FFFFFF',
                color: '#1D1D1F',
                border: '1px solid rgba(0,0,0,0.08)',
                borderRadius: '16px',
                fontSize: '14px',
                fontWeight: '600',
                boxShadow: '0 10px 30px rgba(0,0,0,0.06)',
              },
              success: {
                iconTheme: { primary: '#0071E3', secondary: '#FFFFFF' },
              },
              error: {
                iconTheme: { primary: '#FF3B30', secondary: '#FFFFFF' },
              },
            }}
          />
        </AuthProvider>
      </body>
    </html>
  );
}
