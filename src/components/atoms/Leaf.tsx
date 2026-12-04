const letterOffsets: Record<string, string> = {
    a: "left-[30%]",
    e: "left-[30%]",
    o: "left-[40%]",
    u: "left-[45%]",
};

export function Leaf({ char }: { char: string }) {
    const offset = letterOffsets[char.toLowerCase()] || "left-1/2";

    return (
        <div
            className={`absolute mt-3.5 ${offset} -translate-x-1/2`}
            style={{ top: "-0.42em", right: "1em" }}
        >
            <svg className="w-[0.6em] h-[0.6em] -mt-[2px] block rotate-310" viewBox="0 0 24 24" fill="none">
                <defs>
                    <linearGradient id="lg" x1="20%" y1="10%" x2="80%" y2="90%">
                        <stop offset="0%" stopColor="#6ee7a0" />
                        <stop offset="50%" stopColor="#22c55e" />
                        <stop offset="100%" stopColor="#15803d" />
                    </linearGradient>
                    <linearGradient id="lg2" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#bbf7d0" stopOpacity="0.6" />
                        <stop offset="100%" stopColor="#4ade80" stopOpacity="0" />
                    </linearGradient>
                    <clipPath id="leafclip">
                        <path d="M4 14C8 5 16 3 20 8C18 17 10 21 4 14Z" />
                    </clipPath>
                </defs>
                <path d="M4 14C8 5 16 3 20 8C18 17 10 21 4 14Z" fill="url(#lg)" stroke="#16a34a" strokeWidth="0.4" />
                <path d="M4 14C8 5 16 3 20 8C18 17 10 21 4 14Z" fill="url(#lg2)" clipPath="url(#leafclip)" />
                <path d="M5.5 13.5C9 11 13.5 9.5 18.5 8.2" stroke="#15803d" strokeWidth="0.9" strokeLinecap="round" />
                <path d="M9 11.5C10.5 10.5 12.5 9.8 14.5 9.5" stroke="#166534" strokeWidth="0.5" strokeLinecap="round" opacity="0.75" />
                <path d="M11.5 10.5C12.8 9.8 14.2 9.4 15.8 9.2" stroke="#166534" strokeWidth="0.45" strokeLinecap="round" opacity="0.65" />
                <path d="M8 13C9.5 12.2 11.2 11.8 13 11.6" stroke="#166534" strokeWidth="0.5" strokeLinecap="round" opacity="0.75" />
                <path d="M6.5 14C8 13.2 9.8 12.9 11.5 12.8" stroke="#166534" strokeWidth="0.45" strokeLinecap="round" opacity="0.65" />
                <path d="M5 12C7.5 8 12 5.5 17 6.5" stroke="#bbf7d0" strokeWidth="0.6" strokeLinecap="round" opacity="0.4" />
            </svg>
        </div>
    );
}