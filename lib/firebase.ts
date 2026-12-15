
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAnalytics, isSupported, type Analytics } from "firebase/analytics";

const firebaseConfig = {
    apiKey: "AIzaSyDw7tTi6chs94NEolKqeMfqE9KQpHaBWOU",
    authDomain: "faxora-59bcf.firebaseapp.com",
    projectId: "faxora-59bcf",
    storageBucket: "faxora-59bcf.firebasestorage.app",
    messagingSenderId: "966804262628",
    appId: "1:966804262628:web:758df31e55a6e7edb466f1",
    measurementId: "G-QXD5Y3Z1QL",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export { app };

export async function getFirebaseAnalytics(): Promise<Analytics | null> {
    if (typeof window === "undefined") {
        return null;
    }

    try {
        const supported = await isSupported();

        if (!supported) {
            return null;
        }

        return getAnalytics(app);
    } catch (error) {
        console.error("Firebase Analytics initialization failed:", error);
        return null;
    }
}
