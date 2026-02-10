import { cn } from '@/lib/utils';
import { 
  Users, 
  Calendar, 
  FileText, 
  Settings, 
  LogOut,
  LayoutDashboard,
  UserPlus,
  ClipboardList,
  Stethoscope,
  Activity
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface SidebarProps {
  role: 'admin' | 'doctor' | 'staff';
}

const menuItems = {
  admin: [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
    { icon: Users, label: 'Patients', path: '/admin/patients' },
    { icon: Stethoscope, label: 'Doctors', path: '/admin/doctors' },
    { icon: Calendar, label: 'Appointments', path: '/admin/appointments' },
    { icon: FileText, label: 'Reports', path: '/admin/reports' },
    { icon: Settings, label: 'Settings', path: '/admin/settings' },
  ],
  doctor: [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/doctor' },
    { icon: Users, label: 'My Patients', path: '/doctor/patients' },
    { icon: ClipboardList, label: 'Treatment Notes', path: '/doctor/treatments' },
    { icon: Activity, label: 'Dental Chart', path: '/doctor/chart' },
    { icon: Calendar, label: 'Schedule', path: '/doctor/schedule' },
  ],
  staff: [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/staff' },
    { icon: UserPlus, label: 'Add Patient', path: '/staff/add-patient' },
    { icon: Calendar, label: 'Appointments', path: '/staff/appointments' },
    { icon: ClipboardList, label: 'Visit Status', path: '/staff/status' },
  ],
};

const roleLabels = {
  admin: 'Administrator',
  doctor: 'Doctor',
  staff: 'Receptionist',
};

export function Sidebar({ role }: SidebarProps) {
  const location = useLocation();
  const items = menuItems[role];

  return (
    <aside className="w-64 h-screen bg-card neu-card rounded-none flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center">
            <span className="text-xl">🦷</span>
          </div>
          <div>
            <h1 className="font-display font-bold text-lg text-foreground">DentalCare</h1>
            <p className="text-xs text-muted-foreground">{roleLabels[role]}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {items.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200',
                'hover:bg-primary/10 hover:translate-x-1',
                isActive
                  ? 'bg-primary/15 text-primary font-medium border-l-4 border-primary pl-3'
                  : 'text-muted-foreground'
              )}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <Link
          to="/"
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all duration-200"
        >
          <LogOut className="w-5 h-5" />
          <span>Switch Role</span>
        </Link>
      </div>
    </aside>
  );
}