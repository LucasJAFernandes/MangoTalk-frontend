const orbs = [
    { className: "absolute -top-12 left-1/2 -translate-x-1/2 w-32 h-32 bg-gradient-to-r from-orange-400 to-orange-600", delay: "" },
    { className: "absolute -bottom-12 left-1/2 -translate-x-1/2 w-32 h-32 bg-gradient-to-r from-yellow-400 to-orange-500", delay: "delay-700" },
    { className: "absolute left-[-3rem] top-1/2 -translate-y-1/2 w-28 h-28 bg-gradient-to-r from-orange-500 to-red-600", delay: "delay-300" },
    { className: "absolute right-[-3rem] top-1/2 -translate-y-1/2 w-28 h-28 bg-gradient-to-r from-yellow-500 to-orange-500", delay: "delay-500" },
    { className: "absolute -top-8 -right-8 w-24 h-24 bg-gradient-to-r from-amber-400 to-orange-600 opacity-40", delay: "" },
    { className: "absolute -bottom-8 -left-8 w-24 h-24 bg-gradient-to-r from-red-500 to-orange-500 opacity-40", delay: "" },
];

export function DecorativeGlow() {
    return (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {orbs.map((orb, i) => (
                <div key={i} className={`${orb.className} ${orb.delay} rounded-full blur-2xl opacity-50 animate-pulse`} />
            ))}
        </div>
    );
}