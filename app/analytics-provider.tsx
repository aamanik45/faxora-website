
"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { logEvent } from "firebase/analytics";
import { getFirebaseAnalytics } from "../lib/firebase";

export default function AnalyticsProvider() {
    const pathname = usePathname();

    useEffect(() => {
        async function trackPageView() {
            const analytics = await getFirebaseAnalytics();

            if (analytics) {
                logEvent(analytics, "page_view", {
                    page_path: pathname,
                    page_title: document.title,
                    page_location: window.location.href,
                });
            }
        }

        trackPageView();
    }, [pathname]);

    return null;
}
