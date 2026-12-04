interface StepLabelProps {
  title: string;
  description: string;
  isActive: boolean;
}

export function StepLabel({ title, description, isActive }: StepLabelProps) {
  return (
    <div>
      <p
        className={`text-[13px] dark:text-white font-bold leading-tight ${
          isActive ? "text-[#1C1917]" : "text-[#78716C]"
        }`}
      >
        {title}
      </p>
      <p className="text-[11.5px] text-[#78716C] dark:text-zinc-400 leading-snug mt-0.5">
        {description}
      </p>
    </div>
  );
}
