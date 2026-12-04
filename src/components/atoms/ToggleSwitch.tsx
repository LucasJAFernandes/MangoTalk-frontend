interface ToggleSwitchProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function ToggleSwitch({ checked = false, onChange }: ToggleSwitchProps) {
  return (
    <div
      onClick={() => onChange?.(!checked)}
      className="w-9 h-5 bg-[#ddd8cc] dark:bg-zinc-600 rounded-full relative cursor-pointer transition-colors"
    >
      <div
        className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-all ${
          checked ? "right-0.5" : "left-0.5"
        }`}
      />
    </div>
  );
}
