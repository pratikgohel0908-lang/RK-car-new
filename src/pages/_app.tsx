import "../components/globals.css";
import type { AppProps } from "next/app";
import { useRouter } from "next/router";
import Navbar from "../components/Navbar";
import RouteProgress from "../components/RouteProgress";
import { SessionProvider } from "next-auth/react";
import { SidebarProvider } from "@/components/layout/SidebarContext"; // ⭐ ADD THIS

function App({ Component, pageProps: { session, ...pageProps } }: AppProps) {
  const router = useRouter();

  const isAdminRoute = router.pathname.startsWith("/admin");
  const authRoutes = ["/login", "/register"];
  const hideNavbar = isAdminRoute || authRoutes.includes(router.pathname);

  return (
    <SessionProvider session={session}>
      <SidebarProvider>
        {!hideNavbar && <Navbar />}
        <RouteProgress />
        <Component {...pageProps} />
      </SidebarProvider>
    </SessionProvider>
  );
}

export default App;
