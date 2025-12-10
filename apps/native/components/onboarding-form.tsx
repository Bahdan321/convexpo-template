import { useRouter } from "expo-router";
import { Button, TextField } from "heroui-native";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function OnboardingForm() {
	const insets = useSafeAreaInsets();
	const router = useRouter();

	const [favoriteDish, setFavoriteDish] = useState("");
	const [isSubmitting, setIsSubmitting] = useState(false);

	const [dishError, setDishError] = useState<string | null>(null);

	const isValidDish = (value: string) => value.trim().length >= 2;

	const canContinue = isValidDish(favoriteDish);

	const handleSubmit = async () => {
		if (!canContinue || isSubmitting) return;
		setIsSubmitting(true);
		try {
			router.replace("/(root)/(main)");
		} catch (e) {
			console.error("Failed to submit onboarding:", e);
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<KeyboardAvoidingView
			behavior={"padding"}
			keyboardVerticalOffset={Platform.OS === "ios" ? 64 : 0}
			className="flex-1"
		>
			<View
				className="flex-1 gap-6 px-8"
				style={{
					paddingTop: insets.top,
					paddingBottom: Platform.OS === "android" ? 20 : insets.bottom,
				}}
			>
				<View className="flex-1 justify-end gap-2 pb-8">
					<Text className="font-extrabold text-4xl text-foreground">
						Онбординг
					</Text>
				</View>

				<View className="gap-4 pb-8">
					<TextField isRequired isInvalid={!!dishError}>
						<TextField.Label>
							{dishError ? "Некорректный ответ" : "Какое ваше любимое блюдо"}
						</TextField.Label>
						<TextField.Input
							className="h-16 rounded-3xl"
							placeholder="Например: пицца"
							autoCapitalize="words"
							value={favoriteDish}
							onChangeText={(val) => {
								setFavoriteDish(val);
								if (val.length === 0) {
									setDishError(null);
								} else if (!isValidDish(val)) {
									setDishError("Некорректный ответ");
								} else {
									setDishError(null);
								}
							}}
						/>
					</TextField>

					<Button
						onPress={handleSubmit}
						size="lg"
						className="rounded-3xl"
						disabled={isSubmitting || !canContinue}
					>
						<Button.Label>
							{isSubmitting ? "Сохранение..." : "Продолжить"}
						</Button.Label>
					</Button>
				</View>
			</View>
		</KeyboardAvoidingView>
	);
}
