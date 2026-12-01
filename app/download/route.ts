import { storeFor } from "../lib/appLinks";

// Target of the QR code on the website and in emails: Android phones go to
// Google Play, iPhones to the App Store, anything else to the app section.
export async function GET(request: Request) {
  const target = storeFor(request.headers.get("user-agent")) ?? new URL("/#mobile-app", request.url).toString();
  return new Response(null, {
    status: 302,
    headers: { Location: target, "Cache-Control": "no-store", Vary: "User-Agent" },
  });
}
