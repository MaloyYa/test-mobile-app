import { createContext, ReactNode, useState } from 'react';

const THEMES = {
    dark: 'dark',
    light: 'light',
} as const;

export type EnumTheme = keyof typeof THEMES;

interface ThemeContextType {
    theme: EnumTheme;
    toggleTheme: () => void;
}
export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);
export const ThemeProvider = ({ children }: { children: ReactNode }) => {
    const [theme, setTheme] = useState<EnumTheme>('light');

    const toggleTheme = () => {
        setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
    };

    return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
};
