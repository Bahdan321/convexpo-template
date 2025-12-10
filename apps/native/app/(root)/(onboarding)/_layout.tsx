import { Stack } from "expo-router";
import { useNavigationOptions } from "@/hooks/useNavigationOptions";

export default function OnboardingLayout() {
	const { standard } = useNavigationOptions();

	return (
		<Stack>
			<Stack.Screen
				name="index"
				options={{
					title: "Создание профиля",
					headerShown: false,
					...standard,
					animation: "fade_from_bottom",
				}}
			/>
		</Stack>
	);
}
