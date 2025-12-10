import { Stack } from "expo-router";
import { useNavigationOptions } from "@/hooks/useNavigationOptions";

export default function MainLayout() {
	const { standard } = useNavigationOptions();
	return (
		<Stack>
			<Stack.Screen
				name="index"
				options={{
					title: "Главная",
					headerShown: false,
					...standard,
					animation: "fade_from_bottom",
				}}
			/>
		</Stack>
	);
}
