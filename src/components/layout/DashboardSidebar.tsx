import React from 'react';
import { NavLink } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { UserRole } from '@/types';
import {
  LayoutDashboard,
  Users,
  UserPlus,
  Building2,
  BarChart3,
  ClipboardList,
  FileText,
  MessageSquare,
  FolderOpen,
  CheckSquare,
  Upload,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface DashboardSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  userRole: UserRole;
}

interface NavItem {
  label: string;
  icon: React.ElementType;
  path: string;
}

const getNavItems = (role: UserRole): NavItem[] => {
  const baseItems: Record<UserRole, NavItem[]> = {
    admin: [
      { label: 'Dashboard', icon: LayoutDashboard, path: '/admin/dashboard' },
      { label: 'Add Manager', icon: UserPlus, path: '/admin/add-manager' },
      { label: 'View Managers', icon: Users, path: '/admin/managers' },
      { label: 'Teams', icon: Building2, path: '/admin/teams' },
      { label: 'Analytics', icon: BarChart3, path: '/admin/analytics' },
    ],
    manager: [
      { label: 'Dashboard', icon: LayoutDashboard, path: '/manager/dashboard' },
      { label: 'My Teams', icon: Building2, path: '/manager/teams' },
      { label: 'Assign Work', icon: ClipboardList, path: '/manager/assign-work' },
      { label: 'Performance', icon: BarChart3, path: '/manager/performance' },
    ],
    leader: [
      { label: 'Dashboard', icon: LayoutDashboard, path: '/leader/dashboard' },
      { label: 'My Team', icon: Users, path: '/leader/team' },
      { label: 'Assign Tasks', icon: ClipboardList, path: '/leader/assign-task' },
      { label: 'Approvals', icon: CheckSquare, path: '/leader/approvals' },
      { label: 'Reports', icon: FileText, path: '/leader/reports' },
    ],
    employee: [
      { label: 'Dashboard', icon: LayoutDashboard, path: '/employee/dashboard' },
      { label: 'My Tasks', icon: ClipboardList, path: '/employee/tasks' },
      { label: 'Submit Work', icon: Upload, path: '/employee/submit-work' },
    ],
  };

  const commonItems: NavItem[] = [
    { label: 'Chat', icon: MessageSquare, path: `/${role}/chat` },
    { label: 'Documents', icon: FolderOpen, path: `/${role}/documents` },
  ];

  return [...baseItems[role], ...commonItems];
};

const DashboardSidebar: React.FC<DashboardSidebarProps> = ({ collapsed, onToggle, userRole }) => {
  const navItems = getNavItems(userRole);

  return (
    <aside
      className={cn(
        'bg-card border-r border-border flex flex-col transition-all duration-300 ease-in-out relative',
        collapsed ? 'w-[4.5rem]' : 'w-64'
      )}
    >
      {/* Logo */}
      <div className="h-16 flex items-center justify-center border-b border-border px-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">P</span>
          </div>
          {!collapsed && (
            <span className="font-semibold text-foreground text-lg">ProgressPad</span>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 overflow-y-auto scrollbar-thin">
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200',
                    'hover:bg-accent hover:text-accent-foreground',
                    isActive
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'text-muted-foreground',
                    collapsed && 'justify-center px-2'
                  )
                }
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Collapse Toggle */}
      <Button
        variant="ghost"
        size="icon"
        onClick={onToggle}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-card border border-border shadow-sm hover:bg-accent"
      >
        {collapsed ? (
          <ChevronRight className="w-3 h-3" />
        ) : (
          <ChevronLeft className="w-3 h-3" />
        )}
      </Button>
    </aside>
  );
};

export default DashboardSidebar;