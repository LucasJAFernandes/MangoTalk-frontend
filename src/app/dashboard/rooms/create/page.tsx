"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { postServersAction } from "@/app/actions/server";
import { CreateServerTemplate } from "@/components/templates/CreateServerTemplate";

interface SelectedImage {
    file: File;
    preview: string;
}

export default function CriarServerPage() {
    const [currentStep, setCurrentStep] = useState(1);
    const [serverName, setServerName] = useState("");
    const [serverDesc, setServerDesc] = useState("");
    const router = useRouter();
    const [storageType, setStorageType] = useState<"cloud" | "local">("cloud");
    const [privacy, setPrivacy] = useState<boolean>(true);
    const [selectedImg, setSelectedImg] = useState<SelectedImage | null>(null);
    const [selectedImages, setSelectedImages] = useState<SelectedImage[]>([]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        const newImages = files
            .filter((f) => f.type.startsWith("image/"))
            .map((file) => ({ file, preview: URL.createObjectURL(file) }));

        setSelectedImages((prev) => {
            const totalImages = prev.length + newImages.length;
            let updatedImages = [...prev, ...newImages];
            if (totalImages > 5) {
                const removedImages = updatedImages.slice(0, totalImages - 5);
                removedImages.forEach((img) => URL.revokeObjectURL(img.preview));
                updatedImages = updatedImages.slice(-5);
            }
            return updatedImages;
        });

        if (newImages.length > 0) {
            setSelectedImg(newImages[newImages.length - 1]);
        }
        e.target.value = "";
    };

    const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

    const handleNext = () => {
        if (currentStep < 4) {
            setCurrentStep((s) => s + 1);
            scrollTop();
        }
    };

    const handleBack = () => {
        if (currentStep > 1) {
            setCurrentStep((s) => s - 1);
            scrollTop();
        }
    };

    const handleStepClick = (step: number) => {
        setCurrentStep(step);
        scrollTop();
    };

    const handleSubmit = async () => {
        try {
            const response = await postServersAction({
                serverName,
                serverDesc,
                privacy,
                icon: selectedImg?.file,
            });
            if (response.success) {
                alert("Server criado com sucesso!");
            } else {
                alert("Ocorreu um erro ao criar o server. Tente novamente.");
            }
        } catch (error) {
            console.error("Erro ao criar server:", error);
            alert("Ocorreu um erro ao criar o server. Tente novamente.");
        }
    };

    return (
        <CreateServerTemplate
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
            onFileChange={handleFileChange}
            onStepClick={handleStepClick}
            onBack={handleBack}
            onNext={handleNext}
            onSubmit={handleSubmit}
            onGoBackPage={() => router.back()}
        />
    );
}