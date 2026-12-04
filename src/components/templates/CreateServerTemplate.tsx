import StepWizard from "@/components/organisms/CreateRoomSteps";
import { ServerPreviewCard } from "../organisms/ServerPreviewCard";
import { WizardActions } from "../molecules/WizardActions";
import { Check } from "lucide-react";
import Image from "next/image";
import StepContent from "../organisms/StepContent";

interface SelectedImage {
    file: File;
    preview: string;
}

interface CreateServerTemplateProps {
    currentStep: number;
    serverName: string;
    setServerName: (v: string) => void;
    serverDesc: string;
    setServerDesc: (v: string) => void;
    storageType: "cloud" | "local";
    setStorageType: (v: "cloud" | "local") => void;
    privacy: boolean;
    setPrivacy: (v: boolean) => void;
    selectedImg: SelectedImage | null;
    setSelectedImg: (img: SelectedImage) => void;
    selectedImages: SelectedImage[];
    onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onStepClick: (step: number) => void;
    onBack: () => void;
    onNext: () => void;
    onSubmit: () => void;
    onGoBackPage: () => void;
}

const TOTAL_STEPS = 4;

export function CreateServerTemplate({
    currentStep,
    serverName,
    setServerName,
    serverDesc,
    setServerDesc,
    storageType,
    setStorageType,
    privacy,
    setPrivacy,
    selectedImg,
    setSelectedImg,
    selectedImages,
    onFileChange,
    onStepClick,
    onBack,
    onNext,
    onSubmit,
    onGoBackPage,
}: CreateServerTemplateProps) {
    return (
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }} className="h-full min-h-0 overflow-y-auto px-3 py-5 overscroll-contain [touch-action:pan-y] sm:px-6 sm:py-8 lg:px-8">
            <button
                onClick={onGoBackPage}
                className="flex items-center gap-1.5 text-[#78716C] text-[13px] font-medium mb-5 hover:text-[#1C1917] transition-colors bg-transparent border-none cursor-pointer"
            >
                <Check size={16} />
                Voltar
            </button>

            <div className="mx-auto max-w-[1300px]">
                <div className="mb-6 flex flex-col gap-1.5 sm:mb-7">
                    <h1 className="flex items-center gap-2.5 text-[26px] font-extrabold text-[#1C1917] dark:text-white sm:text-[32px]">
                        Criar server{" "}
                        <Image src="/logo_notext.png" alt="MangoTalk Logo" width={40} height={40} className="h-10 w-10" />
                    </h1>
                    <p className="text-[#78716C] dark:text-zinc-400 text-[14px]">
                        Cria o teu espaço seguro para conversar do teu jeito.
                    </p>
                </div>

                <div className="grid items-start gap-5 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-6 xl:grid-cols-[240px_minmax(0,1fr)_300px] xl:gap-8">
                    <StepWizard currentStep={currentStep} onStepClick={onStepClick} />

                    <div className="w-full min-w-0 rounded-2xl bg-white p-4 shadow-sm dark:bg-[#1e1e1e] sm:p-7">
                        <StepContent
                            currentStep={currentStep}
                            serverName={serverName}
                            setServerName={setServerName}
                            serverDesc={serverDesc}
                            setServerDesc={setServerDesc}
                            storageType={storageType}
                            setStorageType={setStorageType}
                            privacy={privacy}
                            setPrivacy={setPrivacy}
                            selectedImg={selectedImg}
                            setSelectedImg={setSelectedImg}
                            selectedImages={selectedImages}
                            selectedImage={selectedImg}
                            onFileChange={onFileChange}
                        />

                        <WizardActions
                            currentStep={currentStep}
                            totalSteps={TOTAL_STEPS}
                            onBack={onBack}
                            onNext={onNext}
                            onSubmit={onSubmit}
                        />
                    </div>

                    <ServerPreviewCard
                        serverName={serverName}
                        serverDesc={serverDesc}
                        privacy={privacy}
                        selectedImg={selectedImg}
                    />
                </div>
            </div>
        </div>
    );
}