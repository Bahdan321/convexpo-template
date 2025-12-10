// const { getDefaultConfig } = require("expo/metro-config");
// const { withUniwindConfig } = require("uniwind/metro");
// const path = require("path");

// /**
//  * Add the monorepo paths to the Metro config.
//  * This allows Metro to resolve modules from the monorepo.
//  *
//  * @see https://docs.expo.dev/guides/monorepos/#modify-the-metro-config
//  * @param {import('expo/metro-config').MetroConfig} config
//  * @returns {import('expo/metro-config').MetroConfig}
//  */
// function withMonorepoPaths(config) {
// 	const projectRoot = __dirname;
// 	const workspaceRoot = path.resolve(projectRoot, "../..");

// 	// #1 - Watch all files in the monorepo
// 	config.watchFolders = [workspaceRoot];

// 	// #2 - Resolve modules within the project's `node_modules` first, then all monorepo modules
// 	config.resolver.nodeModulesPaths = [
// 		path.resolve(projectRoot, "node_modules"),
// 		path.resolve(workspaceRoot, "node_modules"),
// 	];

// 	return config;
// }

// /** @type {import('expo/metro-config').MetroConfig} */
// const config = getDefaultConfig(__dirname);

// // Apply monorepo configuration first
// const monorepoConfig = withMonorepoPaths(config);

// // Then apply Uniwind configuration
// const uniwindConfig = withUniwindConfig(monorepoConfig, {
// 	cssEntryFile: "./global.css",
// 	dtsFile: "./uniwind-types.d.ts",
// 	extraThemes: [
// 		'alpha-light',
// 		'alpha-dark',
// 		'lavender-light',
// 		'lavender-dark',
// 		'mint-light',
// 		'mint-dark',
// 		'sky-light',
// 		'sky-dark',
// 	],
// });

// module.exports = uniwindConfig;

// Learn more https://docs.expo.io/guides/customizing-metro
// const { getDefaultConfig } = require("expo/metro-config");
// const { FileStore } = require("metro-cache");
// const { withUniwindConfig } = require("uniwind/metro");
// const path = require("node:path");

// const config = withUniwindConfig(
// 	withTurborepoManagedCache(
// 		withMonorepoPaths(getDefaultConfig(__dirname))
// 	),
// 	{
// 		cssEntryFile: "./global.css",
// 		dtsFile: "./uniwind-types.d.ts",
// 		extraThemes: [
// 			'alpha-light',
// 			'alpha-dark',
// 			'lavender-light',
// 			'lavender-dark',
// 			'mint-light',
// 			'mint-dark',
// 			'sky-light',
// 			'sky-dark',
// 		],
// 	}
// );

// config.resolver.unstable_enablePackageExports = true;

// config.resolver.disableHierarchicalLookup = true;

// module.exports = config;

// /**
//  * Add the monorepo paths to the Metro config.
//  * This allows Metro to resolve modules from the monorepo.
//  *
//  * @see https://docs.expo.dev/guides/monorepos/#modify-the-metro-config
//  * @param {import('expo/metro-config').MetroConfig} config
//  * @returns {import('expo/metro-config').MetroConfig}
//  */
// function withMonorepoPaths(config) {
// 	const projectRoot = __dirname;
// 	const workspaceRoot = path.resolve(projectRoot, "../..");

// 	// #1 - Watch all files in the monorepo
// 	config.watchFolders = [workspaceRoot];

// 	// #2 - Resolve modules within the project's `node_modules` first, then all monorepo modules
// 	config.resolver.nodeModulesPaths = [
// 		path.resolve(projectRoot, "node_modules"),
// 		path.resolve(workspaceRoot, "node_modules"),
// 	];

// 	return config;
// }

// /**
//  * Move the Metro cache to the `.cache/metro` folder.
//  * If you have any environment variables, you can configure Turborepo to invalidate it when needed.
//  *
//  * @see https://turbo.build/repo/docs/reference/configuration#env
//  * @param {import('expo/metro-config').MetroConfig} config
//  * @returns {import('expo/metro-config').MetroConfig}
//  */
// function withTurborepoManagedCache(config) {
// 	config.cacheStores = [
// 		new FileStore({ root: path.join(__dirname, ".cache/metro") }),
// 	];
// 	return config;
// }

const { getDefaultConfig } = require("expo/metro-config");
const { withUniwindConfig } = require("uniwind/metro");

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

const uniwindConfig = withUniwindConfig(config, {
	cssEntryFile: "./global.css",
	dtsFile: "./uniwind-types.d.ts",
	extraThemes: [
		"alpha-light",
		"alpha-dark",
		// 'lavender-light',
		// 'lavender-dark',
		// 'mint-light',
		// 'mint-dark',
		// 'sky-light',
		// 'sky-dark',
	],
});

module.exports = uniwindConfig;
