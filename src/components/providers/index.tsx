import { TooltipProvider } from '@/components/ui/tooltip';
import { Toaster } from 'sonner';

import { ColorThemeProvider } from './color-theme';
import { QueryProvider } from './query';
import { ThemeProvider } from './theme';

export function Providers({ children }: React.PropsWithChildren) {
  return (
    <QueryProvider>
      <ThemeProvider>
        <ColorThemeProvider>
          <TooltipProvider>{children}</TooltipProvider>
          <Toaster position="top-right" richColors />
        </ColorThemeProvider>
      </ThemeProvider>
    </QueryProvider>
  );
}
