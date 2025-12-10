import type React from "react";
import {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useMemo,
} from "react";
import { Uniwind, useUniwind } from "uniwind";

type ThemeName =
	| "light"
	| "dark"
	// | 'lavender-light'
	// | 'lavender-dark'
	// | 'mint-light'
	// | 'mint-dark'
	// | 'sky-light'
	// | 'sky-dark'
	| "alpha-light"
	| "alpha-dark";

interface AppThemeContextType {
	currentTheme: string;
	isLight: boolean;
	isDark: boolean;
	setTheme: (theme: ThemeName) => void;
	toggleTheme: () => void;
}

const AppThemeContext = createContext<AppThemeContextType | undefined>(
	undefined,
);

export const AppThemeProvider: React.FC<{ children: React.ReactNode }> = ({
	children,
}) => {
	const { theme } = useUniwind();

	// Устанавливаем тему alpha-light по умолчанию при первом запуске
	useEffect(() => {
		// Оборачиваем в try-catch, чтобы избежать краша если тема еще не загружена бандлером
		try {
			if (theme === "light") {
				Uniwind.setTheme("alpha-light");
				// Uniwind.setTheme('light');
			} else if (theme === "dark") {
				Uniwind.setTheme("alpha-dark");
				// Uniwind.setTheme('dark');
			}
			// Uniwind.setTheme('mint-light');
			// Uniwind.setTheme('alpha-dark');
		} catch (error) {
			console.warn("Failed to set initial theme:", error);
		}
	}, []);

	const isLight = useMemo(() => {
		return theme === "light" || theme.endsWith("-light");
	}, [theme]);

	const isDark = useMemo(() => {
		return theme === "dark" || theme.endsWith("-dark");
	}, [theme]);

	const setTheme = useCallback((newTheme: ThemeName) => {
		Uniwind.setTheme(newTheme);
	}, []);

	const toggleTheme = useCallback(() => {
		switch (theme) {
			case "light":
				Uniwind.setTheme("dark");
				break;
			case "dark":
				Uniwind.setTheme("light");
				break;
			case "alpha-light":
				Uniwind.setTheme("alpha-dark");
				break;
			case "alpha-dark":
				Uniwind.setTheme("alpha-light");
				break;
			case "lavender-light":
				Uniwind.setTheme("lavender-dark");
				break;
			case "lavender-dark":
				Uniwind.setTheme("lavender-light");
				break;
			case "mint-light":
				Uniwind.setTheme("mint-dark");
				break;
			case "mint-dark":
				Uniwind.setTheme("mint-light");
				break;
			case "sky-light":
				Uniwind.setTheme("sky-dark");
				break;
			case "sky-dark":
				Uniwind.setTheme("sky-light");
				break;
		}
	}, [theme]);

	const value = useMemo(
		() => ({
			currentTheme: theme,
			isLight,
			isDark,
			setTheme,
			toggleTheme,
		}),
		[theme, isLight, isDark, setTheme, toggleTheme],
	);

	return (
		<AppThemeContext.Provider value={value}>
			{children}
		</AppThemeContext.Provider>
	);
};

export const useAppTheme = () => {
	const context = useContext(AppThemeContext);
	if (!context) {
		throw new Error("useAppTheme must be used within AppThemeProvider");
	}
	return context;
};
