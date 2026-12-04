"use client"
import { SunIcon, MoonIcon } from "lucide-react";
import { useTheme } from 'next-themes';
interface ThemeToggleProps {
    compressed: boolean,
}

export const ThemeToggle = ({ compressed }: ThemeToggleProps) => {
    const { theme, setTheme, resolvedTheme } = useTheme();
    const isDark = (theme ?? resolvedTheme) === 'dark';
    if (compressed) {
        return (
            <button
                type="button"
                onClick={() => setTheme(isDark ? 'light' : 'dark')}
                className="inline-flex items-center gap-2 cursor-pointer px-3 py-1.5 text-sm "
                aria-label="Toggle theme"
            >
                {isDark ? <SunIcon /> : <MoonIcon />}
            </button>);
    } else {
        return (
            <div className="flex items-center justify-center gap-2 px-2 pb-3 pt-3 border-t border-gray-100 dark:border-gray-800">
                <span className="text-sm"><SunIcon /></span>
                <button
                    onClick={() => setTheme(isDark ? 'light' : 'dark')}
                    className={`
          relative w-14 h-7 rounded-full transition-colors duration-300
          ${isDark ? 'bg-orange-500' : 'bg-gray-300'}
        `}
                    aria-label="Alternar tema"
                >
                    <span
                        className={`
            absolute top-[2px] left-[2px] w-6 h-6 bg-white rounded-full shadow-md transition-transform duration-300
            ${isDark ? 'translate-x-7' : 'translate-x-0'}
          `}
                    />
                </button>
                <span className="text-sm"><MoonIcon /></span>
            </div>
        );
    }
};