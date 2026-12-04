'use client';

import React, { createContext, useContext, useEffect } from 'react';
import { ThemeProvider } from 'next-themes';
import { getPublicConfig } from '@/app/actions/config';
import { useConfigStore } from '@/lib/store/config-store';
import type { User } from '@/contexts/UserContext';

type AuthContextType = {
  isAuthenticated: boolean;
  user: User | null;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

type ProvidersProps = {
  children: React.ReactNode;
};

export function Providers({ children }: ProvidersProps) {
  const setConfig = useConfigStore((s) => s.setConfig);

  useEffect(() => {
    getPublicConfig().then(setConfig);
  }, [setConfig]);

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <AuthContext.Provider value={{ isAuthenticated: false, user: null }}>
        {children}
      </AuthContext.Provider>
    </ThemeProvider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};


