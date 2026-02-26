import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import StoreProvider from "@/redux/storeProvider";
import Header from "@/components/navbar/header";
import { ThemeProvider } from "next-themes";
import Footer from "@/components/navbar/footer";
import { ToastContainer } from "react-toastify";
import CheckUserFuction from "@/components/ui/CheckUser";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Examiner Remuneration",
  description: "Examiner Remuneration",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <StoreProvider>
          <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
        >
          <ToastContainer
                theme="light"
                position="bottom-right"
            />
            <CheckUserFuction />
          <Header />
        {children}
        <Footer />
        </ThemeProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
