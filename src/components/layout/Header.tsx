import React, { useState } from 'react';
import { Menu, Bell, Search, User, Settings, LogOut, Plus } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Dropdown, DropdownItem } from '../ui/Dropdown';
import { Badge } from '../ui/Badge';
import { cn } from '../../utils/cn';

export interface HeaderProps {
  title?: string;
  user?: {
    name: string;
    email: string;
    avatar?: string;
  };
  onMenuClick?: () => void;
  onSearch?: (query: string) => void;
  onCreateTodo?: () => void;
  onLogout?: () => void;
  showSearch?: boolean;
  showNotifications?: boolean;
  notificationCount?: number;
  className?: string;
}

export function Header({
  title = "Todo App",
  user,
  onMenuClick,
  onSearch,
  onCreateTodo,
  onLogout,
  showSearch = true,
  showNotifications = true,
  notificationCount = 0,
  className,
}: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(searchQuery);
  };

  const userMenuItems: DropdownItem[] = [
    {
      label: 'Profile',
      value: 'profile',
      icon: <User className="h-4 w-4" />,
      onClick: () => {
        // Handle profile navigation
        console.log('Navigate to profile');
      },
    },
    {
      label: 'Settings',
      value: 'settings',
      icon: <Settings className="h-4 w-4" />,
      onClick: () => {
        // Handle settings navigation
        console.log('Navigate to settings');
      },
    },
    {
      label: 'Sign Out',
      value: 'logout',
      icon: <LogOut className="h-4 w-4" />,
      destructive: true,
      onClick: onLogout,
    },
  ];

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b border-border bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:bg-gray-950/95 dark:supports-[backdrop-filter]:bg-gray-950/60",
        className
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Left section */}
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={onMenuClick}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </Button>

            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
                {title}
              </h1>
            </div>
          </div>

          {/* Center section - Search */}
          {showSearch && (
            <div className="hidden md:block flex-1 max-w-lg mx-8">
              <form onSubmit={handleSearchSubmit} className="relative">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search todos..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 pr-4"
                  />
                </div>
              </form>
            </div>
          )}

          {/* Right section */}
          <div className="flex items-center space-x-2">
            {/* Create Todo Button */}
            {onCreateTodo && (
              <Button
                onClick={onCreateTodo}
                size="sm"
                className="hidden sm:inline-flex"
              >
                <Plus className="h-4 w-4 mr-2" />
                New Todo
              </Button>
            )}

            {/* Mobile Create Button */}
            {onCreateTodo && (
              <Button
                onClick={onCreateTodo}
                size="icon"
                className="sm:hidden"
                aria-label="Create new todo"
              >
                <Plus className="h-4 w-4" />
              </Button>
            )}

            {/* Search button for mobile */}
            {showSearch && (
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                aria-label="Search"
              >
                <Search className="h-5 w-5" />
              </Button>
            )}

            {/* Notifications */}
            {showNotifications && (
              <div className="relative">
                <Button variant="ghost" size="icon" aria-label="Notifications">
                  <Bell className="h-5 w-5" />
                  {notificationCount > 0 && (
                    <Badge
                      variant="destructive"
                      size="sm"
                      className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-xs"
                    >
                      {notificationCount > 99 ? '99+' : notificationCount}
                    </Badge>
                  )}
                </Button>
              </div>
            )}

            {/* User Menu */}
            {user && (
              <Dropdown
                trigger={
                  <Button variant="ghost" className="flex items-center space-x-2 px-2">
                    <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
                      {user.avatar ? (
                        <img
                          src={user.avatar}
                          alt={user.name}
                          className="h-8 w-8 rounded-full object-cover"
                        />
                      ) : (
                        <span className="text-sm font-medium text-primary-foreground">
                          {user.name.charAt(0).toUpperCase()}
                        </span>
                      )}
                    </div>
                    <div className="hidden md:block text-left">
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {user.name}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        {user.email}
                      </div>
                    </div>
                  </Button>
                }
                items={userMenuItems}
                placement="bottom-end"
              />
            )}
          </div>
        </div>

        {/* Mobile search bar */}
        {showSearch && (
          <div className="md:hidden pb-4">
            <form onSubmit={handleSearchSubmit} className="relative">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search todos..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 pr-4"
                />
              </div>
            </form>
          </div>
        )}
      </div>
    </header>
  );
}