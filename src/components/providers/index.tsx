'use client';

import { TooltipProvider } from '@/components/ui/tooltip';
import { Toaster } from 'sonner';

import { AuthProvider } from './auth';
import { CartProvider } from './cart';
import { QueryProvider } from './query';
import { ThemeProvider } from './theme';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <QueryProvider>
        <AuthProvider>
          <CartProvider>
            <TooltipProvider>
              {children}
              <Toaster />
            </TooltipProvider>
          </CartProvider>
        </AuthProvider>
      </QueryProvider>
    </ThemeProvider>
  );
}
