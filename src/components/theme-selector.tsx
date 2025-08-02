'use client';

import { useColorTheme } from '@/components/providers/color-theme';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { type ThemeKey, themes } from '@/lib/themes';
import { cn } from '@/lib/utils';
import { Moon, Palette, Sun } from 'lucide-react';
import React from 'react';

export function ThemeSelector() {
  const { currentTheme, setTheme, isDark, toggleDarkMode } = useColorTheme();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" className="relative">
          <Palette className="h-[1.2rem] w-[1.2rem]" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <div className="px-2 py-1.5">
          <p className="text-sm font-medium">Choose Theme</p>
        </div>
        <DropdownMenuSeparator />

        <div className="grid grid-cols-2 gap-1 p-2">
          {Object.entries(themes).map(([key, theme]) => (
            <DropdownMenuItem
              key={key}
              onClick={() => setTheme(key as ThemeKey)}
              className={cn(
                'flex items-center gap-2 cursor-pointer rounded-md p-2',
                currentTheme === key && 'bg-accent',
              )}
            >
              <span className="text-lg">{theme.icon}</span>
              <span className="text-xs">{theme.name}</span>
            </DropdownMenuItem>
          ))}
        </div>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          onClick={toggleDarkMode}
          className="flex items-center gap-2 cursor-pointer"
        >
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
