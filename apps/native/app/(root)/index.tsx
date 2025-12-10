import { api, useQuery } from "@convexpo/backend";
import { useConvexAuth } from "convex/react";
import { Redirect } from "expo-router";
import { Text, View } from "react-native";

export default function RootIndexRedirect() {
	const { isAuthenticated } = useConvexAuth();
	const data = useQuery(api.user.fetchUserAndProfile);

	// Пока не знаем статус аутентификации или данные пользователя загружаются
	if (!isAuthenticated || data === undefined) {
		return (
			<View className="flex-1 items-center justify-center bg-background">
				<Text className="text-muted-foreground">Загрузка...</Text>
			</View>
		);
	}

	// Если данные пользователя есть и у профиля задано имя — ведём на главную
	if (data && data.profile && data.profile.name) {
		return <Redirect href="/(root)/(main)" />;
	}

	// Иначе — ведём на онбординг
	return <Redirect href="/(root)/(onboarding)" />;
}
