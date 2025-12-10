// src/pages/_app.tsx
import "../components/globals.css";
import type { AppProps } from "next/app";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "nprogress/nprogress.css";
import Navbar from "../components/Navbar";
import { useRouter } from "next/router";
import { Outfit } from "next/font/google";
import RouteProgress from "../components/RouteProgress";
import { SessionProvider } from "next-auth/react";

const outfit = Outfit({ subsets: ["latin"] });

function App({ Component, pageProps: { session, ...pageProps } }: AppProps) {
  const router = useRouter();

  const isAdminRoute = router.pathname.startsWith("/admin");
  const authRoutes = ["/login", "/register"];
  
  const hideNavbar = isAdminRoute || authRoutes.includes(router.pathname);
  
  return (
    <SessionProvider session={session}>
      <div className={outfit.className}>
        {!hideNavbar && <Navbar />}
        <RouteProgress />
        <Component {...pageProps} />
      </div>
    </SessionProvider>
  );
}

export default App;
