"use client";
import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "app-settings";
const SETTINGS_EVENT = "app-settings-changed";

export type Settings = {
    pushToTalk: boolean;
    pttKeyCode: string;
    pttKeyLabel: string;
    noiseSuppression: boolean;
    micDeviceId: string;
    micLabel: string;
    inputVolume: number;
    outputVolume: number;
    cameraDeviceId: string;
    cameraLabel: string;
    cameraQuality: string;
    notifEnabled: boolean;
    notifSounds: boolean;
    notifMessages: boolean;
    notifFriendRequests: boolean;
    fontSize: string;
    language: string;
};

export const DEFAULT_SETTINGS: Settings = {
    pushToTalk: false,
    pttKeyCode: "CapsLock",
    pttKeyLabel: "Caps Lock",
    noiseSuppression: true,
    micDeviceId: "",
    micLabel: "Predefinido do sistema",
    inputVolume: 62,
    outputVolume: 38,
    cameraDeviceId: "",
    cameraLabel: "Predefinida do sistema",
    cameraQuality: "720p (HD)",
    notifEnabled: true,
    notifSounds: true,
    notifMessages: true,
    notifFriendRequests: true,
    fontSize: "Médio",
    language: "Português (Portugal)",
};

function readFromStorage(): Settings {
    if (typeof window === "undefined") return DEFAULT_SETTINGS;
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) return DEFAULT_SETTINGS;
        return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
    } catch {
        return DEFAULT_SETTINGS;
    }
}

function writeToStorage(settings: Settings) {
    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
        window.dispatchEvent(new CustomEvent(SETTINGS_EVENT, { detail: settings }));
    } catch {
    }
}
export function useSettings() {
    const [settings, setSettingsState] = useState<Settings>(DEFAULT_SETTINGS);
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setSettingsState(readFromStorage());
        setLoaded(true);

        const handleCustom = (e: Event) => {
            setSettingsState((e as CustomEvent<Settings>).detail);
        };
        const handleStorage = (e: StorageEvent) => {
            if (e.key === STORAGE_KEY) setSettingsState(readFromStorage());
        };
        window.addEventListener(SETTINGS_EVENT, handleCustom);
        window.addEventListener("storage", handleStorage);
        return () => {
            window.removeEventListener(SETTINGS_EVENT, handleCustom);
            window.removeEventListener("storage", handleStorage);
        };
    }, []);

    const update = useCallback(
        <K extends keyof Settings>(key: K, value: Settings[K]) => {
            setSettingsState((prev) => {
                const next = { ...prev, [key]: value };
                writeToStorage(next);
                return next;
            });
        },
        []
    );

    const updateMany = useCallback((patch: Partial<Settings>) => {
        setSettingsState((prev) => {
            const next = { ...prev, ...patch };
            writeToStorage(next);
            return next;
        });
    }, []);

    const reset = useCallback(() => {
        setSettingsState(DEFAULT_SETTINGS);
        writeToStorage(DEFAULT_SETTINGS);
    }, []);

    return { settings, update, updateMany, reset, loaded };
}