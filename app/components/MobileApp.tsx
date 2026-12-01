"use client";
import { useLang } from "../context/LanguageContext";
import { APP_STORE_URL, PLAY_STORE_URL } from "../lib/appLinks";

// Official store badges (Google Play: AR/EN artwork from Google; App Store:
// Apple's badge). One QR code that opens the right store on each phone.
export default function MobileApp() {
  const { lang } = useLang();
  const ar = lang === "ar";

  return (
    <section id="mobile-app" className="bg-slate-50 py-20 text-slate-900" dir={ar ? "rtl" : "ltr"}>
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-10 px-6 md:flex-row md:justify-between">
        <div className="max-w-xl text-center md:text-start">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            {ar ? "تطبيق HR Dock للموظفين" : "The HR Dock app for employees"}
          </h2>
          <p className="mb-8 text-lg leading-relaxed text-slate-600">
            {ar
              ? "سجّل الحضور، اطلب إجازة، وشوف قسيمة راتبك من موبايلك. سجّل الدخول ببيانات الحساب اللي بتديهالك إدارة الموارد البشرية في شركتك."
              : "Check in, request leave and see your payslip from your phone. Sign in with the account details your company's HR gives you."}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 md:justify-start">
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={ar ? "حمّل التطبيق من Google Play" : "Get it on Google Play"}
              className="transition-opacity hover:opacity-80"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={ar ? "/badges/google-play-ar.png" : "/badges/google-play-en.png"}
                alt={ar ? "احصل عليه من Google Play" : "Get it on Google Play"}
                width={162}
                height={48}
                className="h-12 w-auto"
              />
            </a>
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={ar ? "حمّل التطبيق من App Store" : "Download on the App Store"}
              className="transition-opacity hover:opacity-80"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/badges/app-store-en.svg" alt="Download on the App Store" width={144} height={48} className="h-12 w-auto" />
            </a>
          </div>
          <p className="mt-3 text-sm text-slate-500">{ar ? "لأجهزة Android و iPhone" : "For Android and iPhone"}</p>
        </div>

        <div className="flex flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/app-download-qr.svg" alt={ar ? "رمز QR لتحميل تطبيق HR Dock" : "QR code to download the HR Dock app"} width={176} height={176} />
          <p className="max-w-[11rem] text-center text-sm text-slate-600">
            {ar ? "امسح الكود بكاميرا الموبايل، وهيفتحلك المتجر المناسب" : "Scan with your phone camera to open your store"}
          </p>
        </div>
      </div>
    </section>
  );
}
