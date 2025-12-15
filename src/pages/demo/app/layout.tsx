

import { SidebarProvider } from '@/components/layout/SidebarContext';
import { ThemeProvider } from '@/components/layout/ThemeContext';



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
          <body>
        <ThemeProvider>
          <SidebarProvider>{children}</SidebarProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
