"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
    return (
        <main className="flex min-h-dvh items-center justify-center bg-[#f9f6f1] px-5 text-[#1a1510] dark:bg-[#141414] dark:text-white">
            <div className="w-full max-w-md text-center">
                <h1 className="text-xl font-bold">Ocorreu um erro</h1>
                <p className="mt-2 text-sm text-[#7a6f60] dark:text-zinc-400">Não foi possível carregar esta página.</p>
                <button type="button" onClick={reset} className="mt-5 rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-600">
                    Tentar novamente
                </button>
            </div>
        </main>
    );
}