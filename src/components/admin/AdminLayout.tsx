import '../../components/globals.css';
import { ThemeProvider } from '../../pages/demo/context/ThemeContext';
import { SidebarProvider } from '../../pages/demo/context/SidebarContext';
import AdminNav from './AdminNav';

export default function AdminLayout({ children }) {
  return (
    <ThemeProvider>
      <SidebarProvider>
        <div className="dark:bg-gray-900 min-h-screen flex">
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
