import { Stack } from "expo-router";
import { useNavigationOptions } from "@/hooks/useNavigationOptions";

export default function AuthLayout() {
	const { root, standard } = useNavigationOptions();
	return (
		<Stack>
			<Stack.Screen
				name="landing"
				options={{
					headerShown: true,
					title: "",
					...standard,
					animation: "fade_from_bottom",
				}}
			/>
			<Stack.Screen
				name="email"
				options={{
					headerShown: false,
					...root,
					animation: "fade_from_bottom",
				}}
			/>
		</Stack>
	);
}
