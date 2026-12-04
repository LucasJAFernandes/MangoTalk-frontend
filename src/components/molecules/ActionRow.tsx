
export function ActionRow({
    title,
    subtitle,
    onClick,
}: {
    title: string;
    subtitle: string;
    onClick?: () => void;
}) {
    return (
        <button
            onClick={onClick}
            className="flex items-center gap-3 px-3.5 py-3 rounded-[14px] border-[1.5px] cursor-pointer text-left font-[inherit] backdrop-blur-sm transition-all duration-150 hover:translate-x-0.5"
        >
            <div className="flex-1 flex flex-col">
                <span className="text-[13.5px] font-bold text-white">{title}</span>
                <span className="text-[11.5px] text-white/75 mt-[1px]">{subtitle}</span>
            </div>
            <span className="text-white/70 text-xl font-light">›</span>
        </button>
    );
}