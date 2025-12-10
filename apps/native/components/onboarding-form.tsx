import { api, useMutation } from "@convexpo/backend";
import { useRouter } from "expo-router";
import { Button, TextField } from "heroui-native";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, Text, View } from "react-native";
import Animated, { FadeInDown, FadeOutUp } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function OnboardingForm() {
	const insets = useSafeAreaInsets();
	const router = useRouter();
	const updateName = useMutation(api.user.updateProfileName);

	const [artistName, setArtistName] = useState("");
	const [genres, setGenres] = useState("");
	const [isSubmitting, setIsSubmitting] = useState(false);

	const [nameError, setNameError] = useState<string | null>(null);
	const [genresError, setGenresError] = useState<string | null>(null);

	const isValidName = (value: string) => value.trim().length >= 2;
	const isValidGenres = (value: string) => value.trim().length > 0;

	const showGenresField = isValidName(artistName);
	const showCreateButton = showGenresField && isValidGenres(genres);

	const handleSubmit = async () => {
		if (!showCreateButton || isSubmitting) return;
		setIsSubmitting(true);
		try {
			const trimmedName = artistName.trim();
			await updateName({ name: trimmedName });
			// Навигация на домашний экран после успешного сохранения
			router.replace("/(root)/(main)");
		} catch (e) {
			console.error("Failed to create profile:", e);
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
						Создание профиля
					</Text>
				</View>

				<View className="gap-4 pb-8">
					{/* Имя артиста */}
					<TextField isRequired isInvalid={!!nameError}>
						<TextField.Label>
							{nameError ? "Некорректное имя" : "Имя артиста"}
						</TextField.Label>
						<TextField.Input
							className="h-16 rounded-3xl"
							placeholder="Введите имя артиста"
							autoCapitalize="words"
							value={artistName}
							onChangeText={(val) => {
								setArtistName(val);
								if (val.length === 0) {
									setNameError(null);
								} else if (!isValidName(val)) {
									setNameError("Некорректное имя");
								} else {
									setNameError(null);
								}
							}}
						/>
					</TextField>

					{/* Поле для жанров: появляется с анимацией после ввода имени */}
					{showGenresField ? (
						<Animated.View entering={FadeInDown} exiting={FadeOutUp}>
							<TextField isRequired isInvalid={!!genresError}>
								<TextField.Label>
									{genresError ? "Некорректные жанры" : "Любимые жанры"}
								</TextField.Label>
								<TextField.Input
									className="h-16 rounded-3xl"
									placeholder="Например: рэп, хип-хоп, джаз"
									autoCapitalize="none"
									value={genres}
									onChangeText={(val) => {
										setGenres(val);
										if (val.length === 0) {
											setGenresError(null);
										} else if (!isValidGenres(val)) {
											setGenresError("Некорректные жанры");
										} else {
											setGenresError(null);
										}
									}}
								/>
							</TextField>
						</Animated.View>
					) : null}

					{/* Кнопка «Создать профиль»: появляется после ввода жанров */}
					{showCreateButton ? (
						<Animated.View entering={FadeInDown} exiting={FadeOutUp}>
							<Button
								onPress={handleSubmit}
								size="lg"
								className="rounded-3xl"
								disabled={isSubmitting}
							>
								<Button.Label>
									{isSubmitting ? "Сохранение..." : "Создать профиль"}
								</Button.Label>
							</Button>
						</Animated.View>
					) : null}
				</View>
			</View>
		</KeyboardAvoidingView>
	);
}
