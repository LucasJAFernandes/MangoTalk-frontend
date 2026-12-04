"use client";

import { useEffect, useState } from "react";

export function useMediaDevices() {
    const [mics, setMics] = useState<MediaDeviceInfo[]>([]);
    const [cameras, setCameras] = useState<MediaDeviceInfo[]>([]);

    useEffect(() => {
        let cancelled = false;
        async function load() {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: true });
                stream.getTracks().forEach((track) => track.stop());
            } catch {
                // Device labels may remain unavailable until permission is granted.
            }
            try {
                const devices = await navigator.mediaDevices.enumerateDevices();
                if (cancelled) return;
                setMics(devices.filter((device) => device.kind === "audioinput"));
                setCameras(devices.filter((device) => device.kind === "videoinput"));
            } catch (error) {
                console.error("Erro ao listar dispositivos:", error);
            }
        }

        load();
        navigator.mediaDevices.addEventListener("devicechange", load);
        return () => {
            cancelled = true;
            navigator.mediaDevices.removeEventListener("devicechange", load);
        };
    }, []);

    return { mics, cameras };
}