
import { ThemeProvider } from '../../pages/demo/context/ThemeContext';
import { SidebarProvider } from '../../pages/demo/context/SidebarContext';
import AdminNav from './AdminNav';
import { useRouter } from 'next/router';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const isAdminRoute = router.pathname.startsWith("/admin");
  const authRoutes = ["/login", "/register"];
  
  const hideNavbar = isAdminRoute || authRoutes.includes(router.pathname);

  return (
    <ThemeProvider>
      <SidebarProvider>
      <div className={`${hideNavbar ? 'min-h-screen' : 'min-h-screen flex'} dark:bg-gray-900`}>
          {/* Sidebar */}
          <div className="fixed top-0 left-0 h-screen w-64 z-50 bg-white shadow">
            <AdminNav />
          </div>
          {/* Main */}
          <div className="ml-64 flex-1 p-6">
            {children}
          </div>
        </div>
      </SidebarProvider>
    </ThemeProvider>
  );
}
