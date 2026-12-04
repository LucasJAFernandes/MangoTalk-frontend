interface StepIndicatorProps {
  stepNumber: number;
  isActive: boolean;
  isCompleted: boolean;
  icon?: React.ReactNode;
}

export function StepIndicator({
  stepNumber,
  isActive,
  isCompleted,
  icon,
}: StepIndicatorProps) {
  return (
    <div
      className={`w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-bold flex-shrink-0 mt-0.5 ${
        isActive
          ? "bg-[#F97316] text-white"
          : isCompleted
          ? "bg-[#22C55E] text-white"
          : "bg-[#E7E2DB] text-[#78716C]"
      }`}
    >
      {isActive ? (
        icon
      ) : isCompleted ? (
        <svg
          width="13"
          height="13"
          fill="none"
          stroke="white"
          strokeWidth="2.5"
          viewBox="0 0 24 24"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      ) : (
        <span>{stepNumber}</span>
      )}
    </div>
  );
}
