// import {
//   Inter_400Regular,
//   Inter_500Medium,
//   Inter_600SemiBold,
//   Inter_700Bold,
//   useFonts,
// } from '@expo-google-fonts/inter';

import "@/global.css";
import { Slot, Stack } from "expo-router";
import { HeroUINativeProvider } from "heroui-native";
import { useCallback } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import {
	KeyboardAvoidingView,
	KeyboardProvider,
} from "react-native-keyboard-controller";
import {
	configureReanimatedLogger,
	ReanimatedLogLevel,
} from "react-native-reanimated";
import { AppThemeProvider } from "@/providers/app-theme-context";
import ConvexProvider from "@/providers/ConvexProvider";
import SplashScreenProvider from "@/providers/SplashScreenProvider";

// const convexUrl = process.env.EXPO_PUBLIC_CONVEX_URL || "";
// const convex = new ConvexReactClient(convexUrl, {
// 	unsavedChangesWarning: false,
// });

configureReanimatedLogger({
	level: ReanimatedLogLevel.warn,
	strict: false,
});

/**
 * Component that wraps app content inside KeyboardProvider
 * Contains the contentWrapper and HeroUINativeProvider configuration
 */
function AppContent() {
	const contentWrapper = useCallback(
		(children: React.ReactNode) => (
			<KeyboardAvoidingView
				pointerEvents="box-none"
				behavior="padding"
				keyboardVerticalOffset={12}
				className="flex-1"
			>
				{children}
			</KeyboardAvoidingView>
		),
		[],
	);

	return (
		<AppThemeProvider>
			<HeroUINativeProvider
				config={{
					toast: {
						contentWrapper,
					},
				}}
			>
				<Slot />
			</HeroUINativeProvider>
		</AppThemeProvider>
	);
}

export default function Layout() {
	//   const fonts = useFonts({
	//     Inter_400Regular,
	//     Inter_500Medium,
	//     Inter_600SemiBold,
	//     Inter_700Bold,
	//   });

	//   if (!fonts) {
	//     return null;
	//   }

	return (
		<GestureHandlerRootView style={{ flex: 1 }}>
			<ConvexProvider>
				<SplashScreenProvider>
					<KeyboardProvider>
						<AppContent />
					</KeyboardProvider>
				</SplashScreenProvider>
			</ConvexProvider>
		</GestureHandlerRootView>
	);
}
