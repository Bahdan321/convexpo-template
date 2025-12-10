import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import { Button, useThemeColor } from "heroui-native";
import { Platform, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Container } from "@/components/container";
import { useAppleAuth, useGoogleAuth } from "@/lib/betterAuth/oauth";

export default function Landing() {
	const insets = useSafeAreaInsets();
	const foreground = useThemeColor("foreground");
	const { signIn: signInWithGoogle, isLoading: isGoogleLoading } =
		useGoogleAuth();
	const { signIn: signInWithApple, isLoading: isAppleLoading } = useAppleAuth();
	return (
		<View
			className="flex-1 gap-4 px-8 pb-12"
			style={{
				paddingTop: insets.top,
				paddingBottom: Platform.OS === "android" ? 20 : insets.bottom,
			}}
		>
			{/* <View className="flex-1 gap-4 px-8 pb-10"> */}
			<View className="flex-1 justify-end">
				{/* <View className="flex-1 justify-end"> */}
				<Text className="font-extrabold text-4xl text-foreground">
					Convexpo Template
				</Text>
				<Text className="text-accent text-xl">Лютый хайп аппа</Text>
			</View>
			{Platform.OS === "android" ? (
				<Button
					className="w-full overflow-hidden rounded-full"
					size="lg"
					variant="tertiary"
					onPress={signInWithGoogle}
					disabled={isGoogleLoading || isAppleLoading}
				>
					<Ionicons name="logo-google" size={20} color={foreground} />
					<Button.Label>Google</Button.Label>
				</Button>
			) : (
				<View className="w-full flex-row gap-4">
					{/* google */}
					<Button
						className="flex-1 overflow-hidden rounded-full"
						size="lg"
						variant="tertiary"
						onPress={signInWithGoogle}
						disabled={isGoogleLoading || isAppleLoading}
					>
						<Ionicons name="logo-google" size={20} color={foreground} />
						<Button.Label>Google</Button.Label>
					</Button>
					{/* apple */}
					<Button
						className="flex-1 overflow-hidden rounded-full"
						size="lg"
						variant="tertiary"
						onPress={signInWithApple}
						disabled={isGoogleLoading || isAppleLoading}
					>
						<Ionicons name="logo-apple" size={20} color={foreground} />
						<Button.Label>Apple</Button.Label>
					</Button>
				</View>
			)}
			<Link href={"/(root)/(auth)/email/otp" as any} asChild>
				<Button className="w-full rounded-full" size="lg" variant="secondary">
					<Button.Label>Продолжить с почтой</Button.Label>
				</Button>
			</Link>
		</View>
	);
}
