module.exports = (api) => {
	api.cache(true);
	const plugins = [];

	plugins.push("react-native-reanimated/plugin");
	plugins.push([
		"module-resolver",
		{
			alias: {
				"@convexpo/backend": "../../packages/backend/index.ts",
				"@/hooks/useNavigationOptions":
					"../../apps/native/hooks/useNavigationOptions.ts",
			},
		},
	]);

	return {
		presets: ["babel-preset-expo"],
		plugins,
	};
};
