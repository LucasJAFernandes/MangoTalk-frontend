import { StepIndicator } from "@/components/atoms/StepIndicator";
import { StepLabel } from "@/components/atoms/StepLabel";

export interface StepConfig {
  num: number;
  title: string;
  desc: string;
  icon: React.ReactNode;
}

interface StepItemProps {
  step: StepConfig;
  isActive: boolean;
  isCompleted: boolean;
  onClick: () => void;
}

export function StepItem({
  step,
  isActive,
  isCompleted,
  onClick,
}: StepItemProps) {
  return (
    <div
      className={`flex min-w-[190px] items-start gap-3 rounded-xl px-3.5 py-3 cursor-pointer transition-all lg:min-w-0 ${
        isActive ? "dark:bg-[#1e1e1e] bg-white shadow-sm" : ""
      }`}
      onClick={onClick}
    >
      <StepIndicator
        stepNumber={step.num}
        isActive={isActive}
        isCompleted={isCompleted}
        icon={step.icon}
      />
      <StepLabel
        title={step.title}
        description={step.desc}
        isActive={isActive}
      />
    </div>
  );
}
