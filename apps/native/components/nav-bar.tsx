import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useThemeColor } from "heroui-native";
import type React from "react";
import { useCallback } from "react";
import { Text, TouchableOpacity, View } from "react-native";

const TabItem: React.FC<{
	icon: keyof typeof Ionicons.glyphMap;
	label: string;
	isActive: boolean;
	onPress: () => void;
}> = ({ icon, label, isActive, onPress }) => {
	const accent = useThemeColor("accent");
	const accentForeground = useThemeColor("default");

	return (
		<TouchableOpacity
			onPress={onPress}
			className="mx-1 flex-1"
			accessibilityRole="tab"
		>
			<View
				className={`min-h-[64px] items-center justify-center rounded-xl px-3 py-3 ${isActive ? "bg-accent shadow-sm" : "bg-transparent"}
        `}
				style={{
					backgroundColor: isActive ? accent : "transparent",
				}}
			>
				<Ionicons
					name={icon}
					size={20}
					color={isActive ? accentForeground : accent}
					style={{ marginBottom: 4 }}
				/>

				<Text
					className={`text-center font-medium text-xs ${isActive ? "text-accent-foreground" : "text-muted-foreground"}
          `}
					style={{
						color: isActive ? accentForeground : accent,
					}}
				>
					{label}
				</Text>
			</View>
		</TouchableOpacity>
	);
};

interface NavBarProps {
	activeSheet: "shop" | "profile" | null;
	currentTab: "home" | "radio" | null;
	onShopPress: () => void;
	onProfilePress: () => void;
}

export default function NavBar({
	activeSheet,
	currentTab,
	onShopPress,
	onProfilePress,
}: NavBarProps) {
	const background = useThemeColor("background");
	const border = useThemeColor("border");
	const router = useRouter();

	const handleHomePress = useCallback(() => {
		if (currentTab != "home") {
			router.push("/(root)/(main)");
		}
	}, [router]);

	const handleRadioPress = useCallback(() => {
		if (currentTab != "radio") {
			router.push("/(root)/(radio)");
		}
	}, [router]);

	return (
		<View
			className="absolute right-0 bottom-0 left-0 border-t pb-6"
			style={{
				backgroundColor: background,
				borderColor: border,
			}}
		>
			<View className="flex-row items-center justify-between px-2 py-3">
				<TabItem
					icon="storefront-outline"
					label="Магазин"
					isActive={activeSheet === "shop"}
					onPress={onShopPress}
				/>

				<TabItem
					icon="home-outline"
					label="Главная"
					isActive={currentTab === "home"}
					onPress={handleHomePress}
				/>

				<TabItem
					icon="radio-outline"
					label="Радио"
					isActive={currentTab === "radio"}
					onPress={handleRadioPress}
				/>

				<TabItem
					icon="person-outline"
					label="Профиль"
					isActive={activeSheet === "profile"}
					onPress={onProfilePress}
				/>
			</View>
		</View>
	);
}
