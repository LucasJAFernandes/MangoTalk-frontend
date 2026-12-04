import { MoveLeft, MoveRight } from "lucide-react";

export function WizardActions({
    currentStep,
    totalSteps,
    onBack,
    onNext,
    onSubmit,
}: {
    currentStep: number;
    totalSteps: number;
    onBack: () => void;
    onNext: () => void;
    onSubmit: () => void;
}) {
    return (
        <div className="flex gap-3 mt-8">
            {currentStep > 1 && (
                <button
                    onClick={onBack}
                    className="flex-1 border border-[#E7E2DB] hover:border-[#F97316] text-[#1C1917] dark:text-white rounded-xl py-3 text-[14px] font-semibold flex items-center justify-center gap-2 transition-all"
                >
                    <MoveLeft size={16} />
                    Voltar
                </button>
            )}
            {currentStep < totalSteps ? (
                <button
                    onClick={onNext}
                    className="flex-1 dark:text-white bg-[#F97316] hover:bg-[#EA6B0A] active:scale-[0.99] text-white rounded-xl py-3 text-[14px] font-semibold flex items-center justify-center gap-2 transition-all"
                >
                    Continuar
                    <MoveRight size={16} />
                </button>
            ) : (
                <button
                    onClick={onSubmit}
                    className="flex-1 dark:text-white bg-orange-500 hover:bg-orange-600 active:scale-[0.99] text-white rounded-xl py-3 text-[14px] font-semibold flex items-center justify-center gap-2 transition-all"
                >
                    Criar Server
                    <MoveRight size={16} />
                </button>
            )}
        </div>
    );
}