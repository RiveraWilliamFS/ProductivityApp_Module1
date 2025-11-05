import { type ExpoConfig } from "@expo/config";

const config: ExpoConfig = {
  name: "ProductivityApp",
  slug: "productivity-app",
  scheme: "prodapp",
  version: "1.0.0",
  orientation: "portrait",
  icon: "./assets/icon.png",
  userInterfaceStyle: "automatic",
  ios: { supportsTablet: true },
  android: { adaptiveIcon: { foregroundImage: "./assets/adaptive-icon.png", backgroundColor: "#FFFFFF" } },
  web: { bundler: "metro", output: "static", favicon: "./assets/favicon.png" },
  experiments: { typedRoutes: true }
};
export default config;
