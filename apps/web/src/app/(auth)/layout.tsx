import type { ReactNode } from 'react';

type AuthLayoutProps = {
  children: ReactNode;
};

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <main className="w-full max-w-md rounded-xl border p-6 shadow-sm">
        {children}
      </main>
    </div>
  );
}