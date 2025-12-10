import { expo } from "@better-auth/expo";
import type { GenericCtx } from "@convex-dev/better-auth";
import { convex } from "@convex-dev/better-auth/plugins";
import { betterAuth } from "better-auth";
import { emailOTP } from "better-auth/plugins";
import type { DataModel } from "../../_generated/dataModel";
import type { ActionCtx } from "../../_generated/server";
import { requireEnv } from "../../util";
import { sendOTPVerification } from "../resend/emails";
import { authComponent } from "./component";
/**
 * NOTE:
 * This createAuth is needed for integrating Convex with Better Auth,
 */
export const createAuth = (
	ctx: GenericCtx<DataModel>,
	{ optionsOnly } = {
		optionsOnly: false,
	},
) => {
	const requireActionCtx = (c: GenericCtx<DataModel>) =>
		c as unknown as ActionCtx;
	return betterAuth({
		database: authComponent.adapter(ctx),
		trustedOrigins: [
			"https://appleid.apple.com",
			requireEnv("EXPO_MOBILE_URL"),
			// requireEnv("EXPO_WEB_URL"),
		],
		emailAndPassword: {
			enabled: true,
			requireEmailVerification: false,
			// sendResetPassword: async ({ user, url }) => {
			// 	await sendResetPassword(requireActionCtx(ctx), {
			// 		to: user.email,
			// 		url,
			// 	});
			// },
		},
		baseURL: requireEnv("CONVEX_SITE_URL"),
		user: {
			deleteUser: {
				enabled: true,
			},
		},
		socialProviders: {
			// apple: {
			// 	clientId: requireEnv("APPLE_CLIENT_ID"),
			// 	clientSecret: requireEnv("APPLE_CLIENT_SECRET"),
			// 	appBundleIdentifier: requireEnv("APPLE_APP_BUNDLE_IDENTIFIER"),
			// },
			google: {
				clientId: requireEnv("GOOGLE_CLIENT_ID"),
				clientSecret: requireEnv("GOOGLE_CLIENT_SECRET"),
			},
		},
		logger: {
			disabled: optionsOnly,
		},
		plugins: [
			expo(),
			convex(),
			emailOTP({
				overrideDefaultEmailVerification: true,
				async sendVerificationOTP({ email, otp, type }) {
					await sendOTPVerification(requireActionCtx(ctx), {
						to: email,
						code: otp,
					});
				},
			}),
		],
	});
};
