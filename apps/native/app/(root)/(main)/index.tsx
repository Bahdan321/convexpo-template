import { api, useQuery } from "@convexpo/backend";
import BottomSheet, {
	BottomSheetBackdrop,
	BottomSheetView,
} from "@gorhom/bottom-sheet";
import { useRouter } from "expo-router";
import { Button, Card } from "heroui-native";
import React, { useCallback, useMemo, useRef, useState } from "react";
import { Platform, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { authClient } from "@/lib/betterAuth/client";

export default function MainRoute() {
	const router = useRouter();
	const data = useQuery(api.user.fetchUserAndProfile);
	const insets = useSafeAreaInsets();

	const signOutBottomSheetRef = useRef<BottomSheet>(null);

	const handleSignOutPress = useCallback(() => {
		signOutBottomSheetRef.current?.expand();
	}, []);

	const renderBackdrop = useCallback(
		(props: any) => (
			<BottomSheetBackdrop
				{...props}
				disappearsOnIndex={-1}
				appearsOnIndex={0}
				pressBehavior="close"
				style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
			/>
		),
		[],
	);

	const renderBackground = useCallback(
		(props: any) => (
			<View
				{...props}
				style={[props.style]}
				className="rounded-t-[15px] bg-background"
			/>
		),
		[],
	);

	const snapPoints = useMemo(() => ["25%", "50%"], []);

	const handleSignOut = async () => {
		try {
			await authClient.signOut();
			router.replace("/(root)/(auth)/landing" as any);
		} catch (e) {
			console.error("Failed to sign out:", e);
		}
	};

	return (
		<View
			className="flex-1 bg-background"
			style={{
				paddingTop: insets.top,
				paddingBottom: Platform.OS === "android" ? 20 : insets.bottom,
			}}
		>
			<Card>
				<Card.Body>
					<View>
						{data?.userMetadata ? (
							<Text>{data.userMetadata}</Text>
						) : (
							<Text>Loading...</Text>
						)}
					</View>
					<Button onPress={handleSignOut}>
						<Button.Label>Open Sign Out sheet</Button.Label>
					</Button>
				</Card.Body>
			</Card>
			<BottomSheet
				ref={signOutBottomSheetRef}
				index={-1}
				snapPoints={snapPoints}
				enablePanDownToClose={true}
				enableOverDrag={false}
				backdropComponent={renderBackdrop}
				backgroundComponent={renderBackground}
				handleIndicatorStyle={{ backgroundColor: "#71717a" }}
				onChange={handleSignOutPress}
			>
				<BottomSheetView style={{ flex: 1 }} className="bg-background">
					<Button onPress={handleSignOut}>
						<Button.Label>Sign Out</Button.Label>
					</Button>
				</BottomSheetView>
			</BottomSheet>
		</View>
	);
}
