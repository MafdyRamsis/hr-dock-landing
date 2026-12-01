// Store links for the HR Dock employee app.
export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.hrdock.mobile";
// Unlisted App Store link: the iOS app does not appear in App Store search.
export const APP_STORE_URL = "https://apps.apple.com/app/id6819200736";
// One link for the QR code: sends each phone to its own store.
export const APP_DOWNLOAD_URL = "https://www.hr-dock.com/download";

export function storeFor(userAgent: string | null): string | null {
  const ua = (userAgent || "").toLowerCase();
  if (ua.includes("android")) return PLAY_STORE_URL;
  // iPadOS reports itself as a Mac, so "macintosh" + touch is not detectable here; iPhone/iPad/iPod are.
  if (/iphone|ipad|ipod/.test(ua)) return APP_STORE_URL;
  return null;
}
