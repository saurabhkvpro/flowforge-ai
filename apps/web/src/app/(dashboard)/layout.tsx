'use client';

import type { ReactNode } from 'react';
import { toggleSidebar } from '@/store/slices/ui.slice';
import { useAppDispatch, useAppSelector } from '@/shared/hooks/redux';

type DashboardLayoutProps = {
  children: ReactNode;
};

export default function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  const dispatch = useAppDispatch();
  const sidebarOpen = useAppSelector((state) => state.ui.sidebarOpen);

  return (
    <div className="min-h-screen">
      <header className="border-b p-4 flex items-center justify-between">
        <span className="font-semibold">Dashboard Layout</span>
        <button
          type="button"
          onClick={() => dispatch(toggleSidebar())}
          className="rounded-md border px-3 py-1 text-sm"
        >
          Toggle Sidebar ({sidebarOpen ? 'Open' : 'Closed'})
        </button>
      </header>

      <main className="p-6">{children}</main>
    </div>
  );
}