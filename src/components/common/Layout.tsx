import { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

interface LayoutProps {
  children: ReactNode;
  role: 'admin' | 'doctor' | 'staff';
  title: string;
  subtitle?: string;
}

export function Layout({ children, role, title, subtitle }: LayoutProps) {
  return (
    <div className="flex min-h-screen bg-gradient-mesh">
      <Sidebar role={role} />
      <main className="flex-1 flex flex-col overflow-hidden">
        <Header title={title} subtitle={subtitle} />
        <div className="flex-1 overflow-auto px-8 pb-8">
          {children}
        </div>
      </main>
    </div>
  );
}