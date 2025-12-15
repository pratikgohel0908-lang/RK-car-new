import "../components/globals.css";
import type { AppProps } from "next/app";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "nprogress/nprogress.css";
import Navbar from "../components/Navbar";
import { useRouter } from "next/router";
import RouteProgress from "../components/RouteProgress";
import { SessionProvider } from "next-auth/react";

function App({ Component, pageProps: { session, ...pageProps } }: AppProps) {
  const router = useRouter();

  const isAdminRoute = router.pathname.startsWith("/admin");
  const authRoutes = ["/login", "/register"];
  
  const hideNavbar = isAdminRoute || authRoutes.includes(router.pathname);
  
  return (
    <SessionProvider session={session}>
  <div>
        {!hideNavbar && <Navbar />}
        <RouteProgress />
        <Component {...pageProps} />
      </div>
    </SessionProvider>
  );
}

export default App;
