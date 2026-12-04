export function AuthBackground() {
    return (
        <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden dark:bg-zinc-900 bg-[#FEF9F3]">
            <svg
                className="absolute bottom-0 left-0 w-full h-80"
                viewBox="0 0 800 300"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
            >
                <path
                    d="M0 300 L0 180 Q100 120 200 160 Q320 200 440 140 Q560 80 680 130 Q740 155 800 120 L800 300 Z"
                    fill="#ffe3c1"
                    opacity="0.80"
                />
                <path
                    d="M0 300 L0 220 Q80 175 180 200 Q300 230 420 185 Q520 145 620 180 Q700 205 800 170 L800 300 Z"
                    fill="#fbc68e"
                    opacity="0.90"
                />
            </svg>
        </div>
    );
}