import Ionicons from "@expo/vector-icons/build/Ionicons";
import { useRouter } from "expo-router";
import { Button, Spinner, TextField, useThemeColor } from "heroui-native";
import { useState } from "react";
import {
	KeyboardAvoidingView,
	Platform,
	Pressable,
	Text,
	View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { authClient } from "@/lib/betterAuth/client";

export default function EmailOtpScreen() {
	const background = useThemeColor("background");
	const foreground = useThemeColor("foreground");
	const [email, setEmail] = useState("");
	const [code, setCode] = useState("");
	const [step, setStep] = useState<"enter-email" | "enter-code">("enter-email");
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [emailError, setEmailError] = useState<string | null>(null);
	const [codeError, setCodeError] = useState<string | null>(null);

	const router = useRouter();

	// Валидация email и OTP
	const isValidEmail = (value: string) =>
		/[^\s@]+@[^\s@]+\.[^\s@]+/.test(value.trim());
	const isValidOtp = (value: string) => /^\d{6}$/.test(value.trim());

	const sendCode = async () => {
		// Валидация email перед отправкой
		if (!isValidEmail(email)) {
			setEmailError("Некорректный email");
			return;
		}
		setIsLoading(true);
		setError(null);
		setEmailError(null);
		try {
			const { error } = await authClient.emailOtp.sendVerificationOtp({
				email: email.trim(),
				type: "sign-in",
				// @ts-expect-error
				metadata: {
					platform: Platform.OS,
				},
			});
			if (error) {
				setError(error?.message ?? "Не удалось отправить код");
				return;
			}
			setStep("enter-code");
		} finally {
			setIsLoading(false);
		}
	};

	const signIn = async () => {
		// Валидация OTP перед входом
		if (!isValidOtp(code)) {
			setCodeError("Некорректный код");
			return;
		}
		setIsLoading(true);
		setError(null);
		setCodeError(null);
		try {
			const { error } = await authClient.signIn.emailOtp({
				email: email.trim(),
				otp: code.trim(),
			});
			if (error) {
				setError(error?.message ?? "Не удалось войти");
				setIsLoading(false);
				return;
			}
			// успех: оставляем спиннер, пока Better Auth сохраняет сессию и выполняет редирект
		} catch (e) {
			setIsLoading(false);
		}
	};

	return (
		<KeyboardAvoidingView
			behavior={"padding"}
			keyboardVerticalOffset={Platform.OS === "ios" ? 64 : 0}
			className="flex-1"
		>
			<View className="flex-1 gap-6 px-8 pb-8">
				<View className="flex-1 justify-end gap-2">
					{/* Кнопка назад в правом верхнем углу */}
					<View className="flex-1 items-end justify-end">
						<Pressable
							className="items-center justify-center rounded-full bg-foreground/10 p-4 px-8"
							onPress={() => {
								router.back();
							}}
						>
							<Ionicons
								name="arrow-back-outline"
								size={20}
								color={foreground}
							/>
						</Pressable>
					</View>
					<Text className="font-extrabold text-4xl text-foreground">
						Вход по email (OTP)
					</Text>
					<Text className="text-muted-foreground">
						{step === "enter-email"
							? "Введите email для получения одноразового кода"
							: `Введите код, который отправили на \n${email.trim()}`}
					</Text>
				</View>
				{step === "enter-email" ? (
					<View className="gap-4">
						<TextField isRequired isInvalid={!!emailError}>
							<TextField.Label>
								{emailError ? "Некорректный email" : "Email"}
							</TextField.Label>
							<TextField.Input
								className="h-16 rounded-3xl"
								placeholder="Введите email"
								keyboardType="email-address"
								autoCapitalize="none"
								value={email}
								onChangeText={(val) => {
									setEmail(val);
									if (val.length === 0) {
										setEmailError(null);
									} else if (!isValidEmail(val)) {
										setEmailError("Некорректный email");
									} else {
										setEmailError(null);
									}
								}}
							>
								<TextField.InputStartContent className="pointer-events-none pl-2">
									{/* icon slot optional */}
								</TextField.InputStartContent>
							</TextField.Input>
						</TextField>
						<Button onPress={sendCode} size="lg" className="rounded-3xl">
							<Button.Label>Отправить код</Button.Label>
							{isLoading ? <Spinner color={background} /> : null}
						</Button>
					</View>
				) : (
					<View className="gap-4">
						<TextField isRequired isInvalid={!!codeError}>
							<TextField.Label>
								{codeError ? "Некорректный код" : "Код из письма"}
							</TextField.Label>
							<TextField.Input
								className="h-16 rounded-3xl"
								placeholder="Код из письма"
								keyboardType="number-pad"
								value={code}
								onChangeText={(val) => {
									setCode(val);
									// Ошибку снизу не показываем; только заголовок и красное состояние
									if (val.length >= 6 && !isValidOtp(val)) {
										setCodeError("Некорректный код");
									} else {
										setCodeError(null);
									}
								}}
							/>
						</TextField>
						{isLoading ? (
							<Button size="lg" className="rounded-3xl" disabled>
								<Spinner color={background} />
							</Button>
						) : (
							<Button onPress={signIn} size="lg" className="rounded-3xl">
								<Button.Label>Войти</Button.Label>
							</Button>
						)}
					</View>
				)}
				{error ? <Text className="text-danger">{error}</Text> : null}
			</View>
		</KeyboardAvoidingView>
	);
}
