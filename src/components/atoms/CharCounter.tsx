export function CharCounter({
    current,
    max,
    className = "",
}: {
    current: number;
    max: number;
    className?: string;
}) {
    return (
        <span className={`text-[11px] text-[#78716C] ${className}`}>
            {current}/{max}
        </span>
    );
}