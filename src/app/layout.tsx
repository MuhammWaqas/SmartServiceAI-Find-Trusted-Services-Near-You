"use client";


import Script from "next/script";
import { Provider } from "react-redux";
import { store, persistor } from "@/redux/store";
import { PersistGate } from "redux-persist/integration/react";
import { usePathname } from "next/navigation";
import Navbar from '@/components/layout/Navbar';
import Footer from "@/components/layout/Footer";
// import Spinner from "@/components/spinners/page";
import { Toaster } from "react-hot-toast";
import "bootstrap/dist/css/bootstrap.min.css";
import "@/styles/globals.css";
// export const metadata = {
//   title: "Home Services Marketplace",
//   description: "AI Based Smart Service Marketplace",
// };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {


  const pathname = usePathname();

  // Hide Navbar/Footer for auth pages
  const hideNavFooter = pathname.startsWith("/auth");

  return (
    <html lang="en">
      <head>

        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" />

        <link href="https://fonts.googleapis.com/css2?family=Heebo:wght@400;500&family=Jost:wght@500;600;700&display=swap" rel="stylesheet" />

        {/* Icons */}
        <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.10.0/css/all.min.css" rel="stylesheet" />

        <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.4.1/font/bootstrap-icons.css" rel="stylesheet" />


        {/* Libraries */}
        <link href="/lib/animate/animate.min.css" rel="stylesheet" />
        <link href="/lib/owlcarousel/assets/owl.carousel.min.css" rel="stylesheet" />
        <link href="/lib/lightbox/css/lightbox.min.css" rel="stylesheet" />

        {/* Bootstrap */}
        <link href="/css/bootstrap.min.css" rel="stylesheet" />

        {/* Custom CSS */}
        <link href="/css/style.css" rel="stylesheet" />

      </head>

      <body>

        <Provider store={store}>
          <PersistGate loading={null} persistor={persistor}>
            {!hideNavFooter && <Navbar />}
            {children}
            <Toaster position="top-right" />
            {!hideNavFooter && <Footer />}
          </PersistGate>
        </Provider>

        {/* <Spinner /> */}


        <Script src="https://code.jquery.com/jquery-3.4.1.min.js" strategy="beforeInteractive" />

        <Script src="https://cdn.jsdelivr.net/npm/bootstrap@5.0.0/dist/js/bootstrap.bundle.min.js" strategy="afterInteractive" />

        <Script src="/lib/wow/wow.min.js" strategy="afterInteractive" />
        <Script src="/lib/easing/easing.min.js" strategy="afterInteractive" />
        <Script src="/lib/waypoints/waypoints.min.js" strategy="afterInteractive" />
        <Script src="/lib/counterup/counterup.min.js" strategy="afterInteractive" />
        <Script src="/lib/owlcarousel/owl.carousel.min.js" strategy="afterInteractive" />
        <Script src="/lib/isotope/isotope.pkgd.min.js" strategy="afterInteractive" />
        <Script src="/lib/lightbox/js/lightbox.min.js" strategy="afterInteractive" />

        <Script src="/js/main.js" strategy="afterInteractive" />

      </body>
    </html>
  );
}
