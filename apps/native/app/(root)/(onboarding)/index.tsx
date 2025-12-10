import { api, useQuery } from "@convexpo/backend";
import { Redirect } from "expo-router";
import { Text, View } from "react-native";
import { OnboardingForm } from "@/components/onboarding-form";

export default function OnboardingRoute() {
	const data = useQuery(api.user.fetchUserAndProfile);

	// Пока идёт загрузка данных из Convex
	if (data === undefined) {
		return (
			<View className="flex-1 items-center justify-center bg-background">
				<Text className="text-muted-foreground">Загрузка...</Text>
			</View>
		);
	}

	// Если у профиля уже есть имя — редиректим на главную
	if (data && data.profile && data.profile.name) {
		return <Redirect href="/(root)/(main)" />;
	}

	// Иначе показываем онбординг форму
	return (
		<View className="flex-1 bg-background">
			<OnboardingForm />
		</View>
	);
}
