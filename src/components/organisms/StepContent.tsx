"use client";

import type { SelectedImage } from "@/types/chat.types";
import { StepBasicInfo } from "./StepBasicInfo";
import { StepStorageType } from "./StepStorageType";
import { StepPrivacy } from "./StepPrivacy";
import { StepReview } from "./StepReview";

interface StepContentProps {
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
    selectedImage: SelectedImage | null;
    onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function StepContent({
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
    selectedImage,
}: StepContentProps) {
    switch (currentStep) {
        case 1:
            return (
                <StepBasicInfo
                    serverName={serverName}
                    setServerName={setServerName}
                    serverDesc={serverDesc}
                    setServerDesc={setServerDesc}
                    selectedImg={selectedImg}
                    setSelectedImg={setSelectedImg}
                    selectedImages={selectedImages}
                    onFileChange={onFileChange}
                />
            );
        case 2:
            return <StepStorageType storageType={storageType} setStorageType={setStorageType} />;
        case 3:
            return <StepPrivacy privacy={privacy} setPrivacy={setPrivacy} />;
        case 4:
            return (
                <StepReview
                    serverName={serverName}
                    serverDesc={serverDesc}
                    storageType={storageType}
                    privacy={privacy}
                    selectedImages={selectedImages}
                    selectedImage={selectedImage}
                />
            );
        default:
            return null;
    }
}