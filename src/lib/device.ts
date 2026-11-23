export type Platform = "macos" | "ios" | "android" | "huawei" | "windows" | "linux";

export const platformNames: Record<Platform, string> = {
  macos: "macOS",
  ios: "iPhone and iPad",
  android: "Android",
  huawei: "Huawei",
  windows: "Windows",
  linux: "Linux",
};

/** What the button says: "Download for Mac", "Get it on the App Store"... */
export const platformLabels: Record<Platform, string> = {
  macos: "Download for Mac",
  ios: "Get it on the App Store",
  android: "Get it on Android",
  huawei: "Get it on Huawei",
  windows: "Download for Windows",
  linux: "Download for Linux",
};

export const platforms = Object.keys(platformNames) as Platform[];

export function isPlatform(value: string): value is Platform {
  return (platforms as string[]).includes(value);
}

/** The device of the visitor, from what the browser says about itself. iPadOS pretends to be a Mac, but a Mac has no touch screen. */
export function detectPlatform(nav: { userAgent: string; maxTouchPoints?: number }): Platform {
  const ua = nav.userAgent;
  if (/iPhone|iPad|iPod/i.test(ua)) return "ios";
  if (/Macintosh/i.test(ua) && (nav.maxTouchPoints ?? 0) > 1) return "ios";
  if (/Android/i.test(ua)) return /HUAWEI|HONOR|HarmonyOS|HMSCore|HMS Core|HuaweiBrowser/i.test(ua) ? "huawei" : "android";
  if (/HarmonyOS|HuaweiBrowser/i.test(ua)) return "huawei";
  if (/Windows/i.test(ua)) return "windows";
  if (/Macintosh|Mac OS X/i.test(ua)) return "macos";
  return "linux";
}
