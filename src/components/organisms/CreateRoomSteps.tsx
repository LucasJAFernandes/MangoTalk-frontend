"use client";

import { InfoIcon, LockIcon, Shield } from "lucide-react";
import { StepItem, StepConfig } from "@/components/molecules/StepItem";

export const STEPS: StepConfig[] = [
    {
        num: 1,
        title: "Informações básicas",
        desc: "Nome, descrição e imagem",
        icon: <InfoIcon size={14} />,
    },
    {
        num: 2,
        title: "Tipo de armazenamento",
        desc: "Escolhe onde as mensagens serão guardadas",
        icon: <LockIcon size={14} />,
    },
    {
        num: 3,
        title: "Configurações",
        desc: "Privacidade e permissões",
        icon: <Shield size={14} />,
    },
    {
        num: 4,
        title: "Conclusão",
        desc: "Revê e cria o teu server",
        icon: <InfoIcon size={14} />,
    },
];

interface StepWizardProps {
    currentStep: number;
    onStepClick: (step: number) => void;
}

export default function StepWizard({ currentStep, onStepClick }: StepWizardProps) {
    return (
        <div className="flex max-w-full gap-1 overflow-x-auto pb-1 lg:sticky lg:top-8 lg:flex-col lg:overflow-visible lg:pb-0">
            {STEPS.map((step) => {
                const isActive = step.num === currentStep;
                const isCompleted = step.num < currentStep;

                return (
                    <StepItem
                        key={step.num}
                        step={step}
                        isActive={isActive}
                        isCompleted={isCompleted}
                        onClick={() => onStepClick(step.num)}
                    />
                );
            })}
        </div>
    );
}