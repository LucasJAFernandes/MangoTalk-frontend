export function RadioDot({ active }: { active: boolean }) {
    return (
        <div
            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                active ? "border-[#F97316]" : "border-[#C4BBB4]"
            }`}
        >
            {active && <div className="w-2.5 h-2.5 rounded-full bg-[#F97316]" />}
        </div>
    );
}