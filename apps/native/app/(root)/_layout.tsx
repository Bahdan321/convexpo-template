import { useConvexAuth } from "convex/react";
import { Stack } from "expo-router";
import { useNavigationOptions } from "@/hooks/useNavigationOptions";

export const unstable_settings = {
	anchor: "index",
};

export default function RootLayout() {
	const { isAuthenticated } = useConvexAuth();
	const { root } = useNavigationOptions();
	/* --------------------------------- return --------------------------------- */
	return (
		<Stack>
			{/* AUTH STACK */}
			<Stack.Protected guard={!isAuthenticated}>
				<Stack.Screen
					name="(auth)"
					options={{
						headerShown: false,
						animation: "fade_from_bottom",
					}}
				/>
			</Stack.Protected>
			{/* AUTHENTICATED NESTED STACK */}
			<Stack.Protected guard={isAuthenticated}>
				{/* INDEX REDIRECTOR */}
				<Stack.Screen
					name="index"
					options={{
						headerShown: false,
						animation: "fade_from_bottom",
					}}
				/>
				{/* ONBOARDING STACK*/}
				<Stack.Screen
					name="(onboarding)"
					options={{
						title: "",
						headerShown: false,
						...root,
						animation: "fade_from_bottom",
					}}
				/>
				{/* MAIN STACK */}
				<Stack.Screen
					name="(main)"
					options={{
						title: "",
						headerShown: false,
						...root,
						animation: "fade_from_bottom",
					}}
				/>
			</Stack.Protected>
		</Stack>
	);
}
