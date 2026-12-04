import { ControlButton } from "@/components/atoms/ControlButton";
import { Mic } from "lucide-react";

const Icon = ({ children }: { children: React.ReactNode }) => (
    <svg
        aria-hidden="true"
        className="size-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        {children}
    </svg>
);

const CameraIcon = () => (
    <Icon>
        <path d="M14 5H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h9l5 3V2l-5 3Z" />
    </Icon>
);

const CameraOffIcon = () => (
    <Icon>
        <path d="m3 3 18 18M14 5H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h9l5 3V2l-5 3Z" />
    </Icon>
);

const MicOffIcon = () => (
    <Icon>
        <path d="m3 3 18 18M9 9v3a3 3 0 0 0 5.12 2.12M15 9V5a3 3 0 0 0-5.12-2.12M5 10v2a7 7 0 0 0 11.68 5.16M12 19v3M8 22h8" />
    </Icon>
);

const LeaveIcon = () => (
    <Icon>
        <path d="M10 17v2a2 2 0 0 0 2 2h7V3h-7a2 2 0 0 0-2 2v2M15 12H3m0 0 4-4m-4 4 4 4" />
    </Icon>
);

interface CallControlsProps {
    isMuted: boolean;
    isCameraEnabled: boolean;
    onToggleMute: () => void;
    onToggleCamera: () => void;
    onLeave: () => void;
}

export const CallControls = ({
    isMuted,
    isCameraEnabled,
    onToggleMute,
    onToggleCamera,
    onLeave,
}: CallControlsProps) => {
    return (
        <div className="flex items-center justify-center gap-2.5 px-4 py-4 border-t border-[#ede9e0] dark:border-zinc-700/40 flex-shrink-0">
            <ControlButton
                onClick={onToggleCamera}
                icon={isCameraEnabled ? <CameraIcon /> : <CameraOffIcon />}
                label={isCameraEnabled ? "Desligar câmara" : "Ligar câmara"}
                variant={isCameraEnabled ? "danger" : "default"}
            />

            <ControlButton
                onClick={onToggleMute}
                icon={isMuted ? <MicOffIcon /> : <Mic />}
                label={isMuted ? "Ativar microfone" : "Desativar microfone"}
                variant={isMuted ? "danger" : "default"}
            />

            <ControlButton
                onClick={onLeave}
                icon={<LeaveIcon />}
                label="Sair da chamada"
                variant="danger"
            />
        </div>
    );
};