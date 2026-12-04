import { Bell, Check, Mic, Palette, Video } from "lucide-react";
import { Select } from "@/components/atoms/Select";
import { ToggleSwitch } from "@/components/atoms/ToggleSwitch";
import type { Settings } from "@/hooks/useSettings";
import { useEffect, useState } from "react";

function SectionCard({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
    return <section className="overflow-hidden rounded-2xl border border-[#ede9e0] bg-white dark:border-zinc-700 dark:bg-[#1e1e1e]"><header className="flex items-center gap-2.5 px-6 pb-4 pt-5"><div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-50 text-orange-500 dark:bg-orange-500/10">{icon}</div><h2 className="text-[15px] font-bold text-[#1a1510] dark:text-white">{title}</h2></header>{children}</section>;
}

function SettingRow({ title, description, control, isLast = false }: { title: string; description?: string; control: React.ReactNode; isLast?: boolean }) {
    return <div className={`flex flex-col items-stretch gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6 ${!isLast ? "border-b border-[#ede9e0] dark:border-zinc-700/60" : ""}`}><div className="min-w-0"><div className="text-[13.5px] font-semibold text-[#1a1510] dark:text-white">{title}</div>{description && <p className="mt-0.5 text-[12.5px] text-[#9a8f80] dark:text-zinc-500">{description}</p>}</div><div className="flex w-full shrink-0 justify-end sm:w-auto">{control}</div></div>;
}

function KeyPicker({ label, onChange }: { label: string; onChange: (code: string, label: string) => void }) {
    const [listening, setListening] = useState(false);
    useEffect(() => {
        if (!listening) return;
        const handleKeyDown = (event: KeyboardEvent) => {
            event.preventDefault();
            if (event.code !== "Escape") onChange(event.code, keyLabel(event));
            setListening(false);
        };
        window.addEventListener("keydown", handleKeyDown, { once: true });
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [listening, onChange]);
    return <button type="button" onClick={() => setListening(true)} className={`flex items-center gap-2 rounded-[10px] border px-3.5 py-2 text-[13px] font-medium ${listening ? "border-orange-400 bg-orange-50 text-orange-500 dark:bg-orange-500/10" : "border-[#ede9e0] bg-white text-[#1a1510] dark:border-zinc-600 dark:bg-zinc-800 dark:text-white"}`}>{listening ? "Prime uma tecla…" : label}<Check className="h-3.5 w-3.5" /></button>;
}

function keyLabel(event: KeyboardEvent) {
    if (event.code === "CapsLock") return "Caps Lock";
    if (event.code === "Space") return "Espaço";
    if (event.code.startsWith("Key")) return event.code.replace("Key", "");
    if (event.code.startsWith("Digit")) return event.code.replace("Digit", "");
    return event.key.length === 1 ? event.key.toUpperCase() : event.code;
}

function Slider({ value, onChange }: { value: number; onChange: (value: number) => void }) {
    return <div className="flex w-full max-w-[220px] items-center gap-2"><input type="range" min={0} max={100} value={value} onChange={(event) => onChange(Number(event.target.value))} className="w-full accent-orange-500 sm:w-40" /><span className="w-8 text-right text-[12px] tabular-nums text-[#9a8f80]">{value}</span></div>;
}

interface SettingsTemplateProps { settings: Settings; mics: MediaDeviceInfo[]; cameras: MediaDeviceInfo[]; update: <K extends keyof Settings>(key: K, value: Settings[K]) => void; reset: () => void; }

export function SettingsTemplate({ settings, mics, cameras, update, reset }: SettingsTemplateProps) {
    const selectMic = (deviceId: string) => { const found = mics.find((device) => device.deviceId === deviceId); update("micDeviceId", deviceId); update("micLabel", found?.label || "Predefinido do sistema"); };
    const selectCamera = (deviceId: string) => { const found = cameras.find((device) => device.deviceId === deviceId); update("cameraDeviceId", deviceId); update("cameraLabel", found?.label || "Predefinida do sistema"); };
    const micOptions = [{ label: "Predefinido do sistema", value: "" }, ...mics.map((device) => ({ label: device.label || `Microfone ${device.deviceId.slice(0, 6)}`, value: device.deviceId }))];
    const cameraOptions = [{ label: "Predefinida do sistema", value: "" }, ...cameras.map((device) => ({ label: device.label || `Câmara ${device.deviceId.slice(0, 6)}`, value: device.deviceId }))];
    return <main className="h-full min-h-0 overflow-y-auto overscroll-contain [touch-action:pan-y]"><div className="mx-auto flex max-w-2xl flex-col gap-4 px-3 py-5 sm:gap-5 sm:px-5 sm:py-8">
        <SectionCard icon={<Mic className="h-4 w-4" />} title="Voz"><SettingRow title="Push-to-Talk" description="Ativado para falar com a tua tecla." control={<ToggleSwitch checked={settings.pushToTalk} onChange={(value) => update("pushToTalk", value)} />} /><SettingRow title="Tecla do Push-to-Talk" description="Escolhe a tecla para falar." control={<KeyPicker label={settings.pttKeyLabel} onChange={(code, label) => { update("pttKeyCode", code); update("pttKeyLabel", label); }} />} /><SettingRow title="Supressão de ruído" description="Reduz o ruído de fundo do microfone." control={<ToggleSwitch checked={settings.noiseSuppression} onChange={(value) => update("noiseSuppression", value)} />} /><SettingRow title="Microfone predefinido" control={<Select value={settings.micDeviceId} onChange={selectMic} options={micOptions} />} /><SettingRow title="Volume de entrada" control={<Slider value={settings.inputVolume} onChange={(value) => update("inputVolume", value)} />} /><SettingRow title="Volume de saída" control={<Slider value={settings.outputVolume} onChange={(value) => update("outputVolume", value)} />} isLast /></SectionCard>
        <SectionCard icon={<Video className="h-4 w-4" />} title="Vídeo"><SettingRow title="Câmara predefinida" control={<Select value={settings.cameraDeviceId} onChange={selectCamera} options={cameraOptions} />} /><SettingRow title="Qualidade da câmara" control={<Select value={settings.cameraQuality} onChange={(value) => update("cameraQuality", value)} options={["480p", "720p (HD)", "1080p (Full HD)"].map((value) => ({ label: value, value }))} />} isLast /></SectionCard>
        <SectionCard icon={<Bell className="h-4 w-4" />} title="Notificações"><SettingRow title="Ativar notificações" control={<ToggleSwitch checked={settings.notifEnabled} onChange={(value) => update("notifEnabled", value)} />} /><SettingRow title="Sons de notificações" control={<ToggleSwitch checked={settings.notifSounds} onChange={(value) => update("notifSounds", value)} />} /><SettingRow title="Notificações de mensagens" control={<ToggleSwitch checked={settings.notifMessages} onChange={(value) => update("notifMessages", value)} />} /><SettingRow title="Pedidos de amizade" control={<ToggleSwitch checked={settings.notifFriendRequests} onChange={(value) => update("notifFriendRequests", value)} />} isLast /></SectionCard>
        <SectionCard icon={<Palette className="h-4 w-4" />} title="Aparência"><SettingRow title="Tamanho da fonte" control={<Select value={settings.fontSize} onChange={(value) => update("fontSize", value)} options={["Pequeno", "Médio", "Grande"].map((value) => ({ label: value, value }))} />} /><SettingRow title="Idioma" control={<Select value={settings.language} onChange={(value) => update("language", value)} options={["Português", "English"].map((value) => ({ label: value, value }))} />} isLast /></SectionCard>
        <div className="flex justify-end"><button type="button" onClick={reset} className="px-2 py-1 text-[12.5px] font-semibold text-[#9a8f80] hover:text-orange-500">Repor predefinições</button></div>
    </div></main>;
}