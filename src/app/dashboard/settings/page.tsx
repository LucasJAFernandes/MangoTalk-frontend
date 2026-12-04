"use client";

import { SettingsTemplate } from "@/components/templates/SettingsTemplate";
import { useMediaDevices } from "@/hooks/useMediaDevices";
import { useSettings } from "@/hooks/useSettings";

export default function ConfiguracoesPage() {
    const { settings, update, reset } = useSettings();
    const { mics, cameras } = useMediaDevices();

    return (
        <SettingsTemplate
            settings={settings}
            mics={mics}
            cameras={cameras}
            update={update}
            reset={reset}
        />
    );
}