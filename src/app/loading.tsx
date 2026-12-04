export default function LoadingPage() {
    return (
        <main className="flex min-h-dvh items-center justify-center bg-[#f9f6f1] dark:bg-[#141414]" aria-label="A carregar">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-orange-500 border-t-transparent" role="status" />
        </main>
    );
}