import React, { useState, ReactNode } from 'react';
import { Header, HeaderProps } from './Header';
import { Sidebar, SidebarProps, CollapsibleSidebar } from './Sidebar';
import { cn } from '../../utils/cn';

export interface LayoutProps {
  children: ReactNode;
  headerProps?: Partial<HeaderProps>;
  sidebarProps?: Partial<SidebarProps>;
  variant?: 'default' | 'collapsible' | 'overlay';
  className?: string;
  contentClassName?: string;
}

export function Layout({
  children,
  headerProps,
  sidebarProps,
  variant = 'default',
  className,
  contentClassName,
}: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const closeSidebar = () => setSidebarOpen(false);
  const toggleCollapse = () => setSidebarCollapsed(!sidebarCollapsed);

  const renderSidebar = () => {
    const commonProps = {
      ...sidebarProps,
      isOpen: sidebarOpen,
      onClose: closeSidebar,
    };

    switch (variant) {
      case 'collapsible':
        return (
          <CollapsibleSidebar
            {...commonProps}
            collapsed={sidebarCollapsed}
            onToggleCollapse={toggleCollapse}
          />
        );
      case 'overlay':
        return <Sidebar {...commonProps} className="lg:hidden" />;
      default:
        return <Sidebar {...commonProps} />;
    }
  };

  return (
    <div className={cn("min-h-screen bg-gray-50 dark:bg-gray-900", className)}>
      {/* Header */}
      <Header
        {...headerProps}
        onMenuClick={toggleSidebar}
      />

      <div className="flex">
        {/* Sidebar */}
        {variant !== 'overlay' && (
          <aside className="hidden lg:block">
            {renderSidebar()}
          </aside>
        )}

        {/* Mobile Sidebar Overlay */}
        {(variant === 'overlay' || variant === 'default') && renderSidebar()}

        {/* Main Content */}
        <main
          className={cn(
            "flex-1 transition-all duration-300",
            variant === 'collapsible' && !sidebarCollapsed && "lg:pl-4",
            variant === 'collapsible' && sidebarCollapsed && "lg:pl-20",
            contentClassName
          )}
        >
          <div className="container mx-auto px-4 py-6 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

// Specialized layout variants
export interface DashboardLayoutProps extends Omit<LayoutProps, 'variant'> {
  user?: HeaderProps['user'];
  onCreateTodo?: () => void;
  onSearch?: (query: string) => void;
  onLogout?: () => void;
}

export function DashboardLayout({
  children,
  user,
  onCreateTodo,
  onSearch,
  onLogout,
  headerProps,
  sidebarProps,
  ...props
}: DashboardLayoutProps) {
  return (
    <Layout
      {...props}
      variant="default"
      headerProps={{
        user,
        onCreateTodo,
        onSearch,
        onLogout,
        showSearch: true,
        showNotifications: true,
        notificationCount: 3,
        ...headerProps,
      }}
      sidebarProps={{
        onCreateTodo,
        ...sidebarProps,
      }}
    >
      {children}
    </Layout>
  );
}

export interface SimpleLayoutProps extends Omit<LayoutProps, 'variant'> {
  showSidebar?: boolean;
  title?: string;
}

export function SimpleLayout({
  children,
  showSidebar = false,
  title = "Todo App",
  headerProps,
  sidebarProps,
  ...props
}: SimpleLayoutProps) {
  return (
    <Layout
      {...props}
      variant={showSidebar ? "default" : "overlay"}
      headerProps={{
        title,
        showSearch: false,
        showNotifications: false,
        ...headerProps,
      }}
      sidebarProps={{
        ...sidebarProps,
      }}
    >
      {children}
    </Layout>
  );
}

// Responsive layout hook
export function useResponsiveLayout() {
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  React.useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
      setIsTablet(window.innerWidth >= 768 && window.innerWidth < 1024);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);

    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  return {
    isMobile,
    isTablet,
    isDesktop: !isMobile && !isTablet,
  };
}

// Layout context for sharing layout state
interface LayoutContextType {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;
  isMobile: boolean;
}

const LayoutContext = React.createContext<LayoutContextType | undefined>(undefined);

export function LayoutProvider({ children }: { children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { isMobile } = useResponsiveLayout();

  const value = {
    sidebarOpen,
    setSidebarOpen,
    sidebarCollapsed,
    setSidebarCollapsed,
    isMobile,
  };

  return (
    <LayoutContext.Provider value={value}>
      {children}
    </LayoutContext.Provider>
  );
}

export function useLayout() {
  const context = React.useContext(LayoutContext);
  if (context === undefined) {
    throw new Error('useLayout must be used within a LayoutProvider');
  }
  return context;
}