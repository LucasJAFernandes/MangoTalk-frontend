import Link from "next/link";

export default function NotFoundPage() {
    return (
        <main className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-[#f9f6f1] px-5 text-[#1a1510] dark:bg-[#141414] dark:text-white">
            <div
                aria-hidden
                className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 animate-pulse rounded-full bg-orange-400/25 blur-3xl dark:bg-orange-500/15"
            />
            <div
                aria-hidden
                className="pointer-events-none absolute -right-32 -bottom-32 h-96 w-96 animate-pulse rounded-full bg-amber-300/30 blur-3xl [animation-delay:1.5s] dark:bg-amber-500/10"
            />

            <div className="relative w-full max-w-md text-center">
                <div className="relative mx-auto flex items-center justify-center select-none">
                    <span className="bg-linear-to-b from-orange-400 to-orange-600 bg-clip-text text-[9rem] leading-none font-black tracking-tighter text-transparent sm:text-[11rem]">
                        404
                    </span>
                </div>

                <h1 className="mt-10 text-2xl font-bold tracking-tight sm:text-3xl">
                    Página não encontrada
                </h1>
                <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[#1a1510]/60 dark:text-white/60">
                    Parece que esta página não existe ou foi movida. Verifica o endereço ou volta ao início.
                </p>

                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-orange-500/30 transition hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-500/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
                    >
                        Voltar ao início
                    </Link>
                </div>
            </div>
        </main>
    );
}