import { Stack } from "expo-router";
import { useNavigationOptions } from "@/hooks/useNavigationOptions";

export default function EmailLayout() {
	const { standard } = useNavigationOptions();
	return (
		<Stack
			screenOptions={{
				gestureEnabled: false,
				...standard,
				animation: "fade_from_bottom",
			}}
		>
			<Stack.Screen
				name="otp"
				options={{
					headerShown: false,
					animation: "fade_from_bottom",
				}}
			/>
		</Stack>
	);
}
