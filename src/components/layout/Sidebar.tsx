import React from 'react';
import {
  Home,
  CheckSquare,
  Calendar,
  Star,
  Archive,
  Trash2,
  Tag,
  Users,
  Settings,
  Plus,
  ChevronRight,
  X,
} from 'lucide-react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { cn } from '../../utils/cn';

export interface SidebarItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  count?: number;
  active?: boolean;
  onClick?: () => void;
  href?: string;
}

export interface SidebarSection {
  title: string;
  items: SidebarItem[];
}

export interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
  sections?: SidebarSection[];
  onCreateTodo?: () => void;
  className?: string;
}

const defaultSections: SidebarSection[] = [
  {
    title: 'Main',
    items: [
      {
        id: 'all',
        label: 'All Todos',
        icon: <Home className="h-4 w-4" />,
        count: 12,
        active: true,
      },
      {
        id: 'today',
        label: 'Today',
        icon: <Calendar className="h-4 w-4" />,
        count: 5,
      },
      {
        id: 'important',
        label: 'Important',
        icon: <Star className="h-4 w-4" />,
        count: 3,
      },
    ],
  },
  {
    title: 'Lists',
    items: [
      {
        id: 'personal',
        label: 'Personal',
        icon: <CheckSquare className="h-4 w-4" />,
        count: 8,
      },
      {
        id: 'work',
        label: 'Work',
        icon: <Users className="h-4 w-4" />,
        count: 4,
      },
    ],
  },
  {
    title: 'Tags',
    items: [
      {
        id: 'urgent',
        label: 'Urgent',
        icon: <Tag className="h-4 w-4" />,
        count: 2,
      },
      {
        id: 'shopping',
        label: 'Shopping',
        icon: <Tag className="h-4 w-4" />,
        count: 1,
      },
    ],
  },
  {
    title: 'Archive',
    items: [
      {
        id: 'completed',
        label: 'Completed',
        icon: <Archive className="h-4 w-4" />,
        count: 25,
      },
      {
        id: 'trash',
        label: 'Trash',
        icon: <Trash2 className="h-4 w-4" />,
        count: 3,
      },
    ],
  },
];

export function Sidebar({
  isOpen = true,
  onClose,
  sections = defaultSections,
  onCreateTodo,
  className,
}: SidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 transform bg-white shadow-lg transition-transform duration-300 ease-in-out dark:bg-gray-900 lg:relative lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
          className
        )}
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-200 px-4 py-4 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Navigation
            </h2>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={onClose}
              aria-label="Close sidebar"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Create Todo Button */}
          {onCreateTodo && (
            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <Button onClick={onCreateTodo} className="w-full justify-start">
                <Plus className="mr-2 h-4 w-4" />
                New Todo
              </Button>
            </div>
          )}

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto px-4 py-4">
            <div className="space-y-6">
              {sections.map((section, sectionIndex) => (
                <div key={section.title}>
                  <h3 className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    {section.title}
                  </h3>
                  <div className="space-y-1">
                    {section.items.map((item) => (
                      <SidebarItem key={item.id} item={item} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </nav>

          {/* Footer */}
          <div className="border-t border-gray-200 p-4 dark:border-gray-700">
            <Button
              variant="ghost"
              className="w-full justify-start"
              onClick={() => {
                // Handle settings navigation
                console.log('Navigate to settings');
              }}
            >
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}

interface SidebarItemProps {
  item: SidebarItem;
}

function SidebarItem({ item }: SidebarItemProps) {
  const handleClick = () => {
    if (item.onClick) {
      item.onClick();
    } else if (item.href) {
      // Handle navigation
      console.log(`Navigate to ${item.href}`);
    }
  };

  return (
    <button
      type="button"
      className={cn(
        "group flex w-full items-center justify-between rounded-md px-3 py-2 text-sm font-medium transition-colors",
        item.active
          ? "bg-primary text-primary-foreground"
          : "text-gray-700 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white"
      )}
      onClick={handleClick}
    >
      <div className="flex items-center space-x-3">
        <span
          className={cn(
            "flex-shrink-0",
            item.active
              ? "text-primary-foreground"
              : "text-gray-400 group-hover:text-gray-500 dark:text-gray-500 dark:group-hover:text-gray-400"
          )}
        >
          {item.icon}
        </span>
        <span className="truncate">{item.label}</span>
      </div>

      <div className="flex items-center space-x-1">
        {item.count !== undefined && item.count > 0 && (
          <Badge
            variant={item.active ? "secondary" : "outline"}
            size="sm"
            className="min-w-[1.5rem] justify-center"
          >
            {item.count}
          </Badge>
        )}
        <ChevronRight
          className={cn(
            "h-3 w-3 opacity-0 transition-opacity",
            item.active
              ? "text-primary-foreground"
              : "text-gray-400 group-hover:opacity-100"
          )}
        />
      </div>
    </button>
  );
}

// Collapsible Sidebar variant
export interface CollapsibleSidebarProps extends SidebarProps {
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

export function CollapsibleSidebar({
  collapsed = false,
  onToggleCollapse,
  ...props
}: CollapsibleSidebarProps) {
  return (
    <div
      className={cn(
        "transition-all duration-300",
        collapsed ? "w-16" : "w-64"
      )}
    >
      <Sidebar
        {...props}
        className={cn(
          "transition-all duration-300",
          collapsed && "w-16",
          props.className
        )}
      />
      
      {/* Toggle button */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute -right-3 top-20 z-50 rounded-full border border-border bg-background shadow-md"
        onClick={onToggleCollapse}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        <ChevronRight
          className={cn(
            "h-4 w-4 transition-transform",
            collapsed ? "rotate-0" : "rotate-180"
          )}
        />
      </Button>
    </div>
  );
}