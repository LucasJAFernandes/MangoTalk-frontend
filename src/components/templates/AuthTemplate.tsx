import { AuthBackground } from "@/components/organisms/AuthBackground";
import { AuthCard } from "@/components/organisms/AuthCard";
import { AuthHero } from "@/components/organisms/AuthHero";

type AuthTab = "login" | "register";

export function AuthTemplate({ tab, onTabChange }: { tab: AuthTab; onTabChange: (tab: AuthTab) => void }) {
  return (
    <>
      <AuthBackground />
      <div className="flex min-h-screen flex-col font-sans">
        <main className="mx-auto flex w-full max-w-7xl flex-1 items-center gap-10 px-10 pb-16 pt-8 lg:grid lg:grid-cols-[1fr_460px]">
          <AuthHero />
          <AuthCard tab={tab} onTabChange={onTabChange} />
        </main>

        <footer className="flex items-center justify-between border-t border-gray-100 px-10 py-4 text-xs text-gray-400">
          <span>© 2024 Mangotalk. Todos os direitos reservados.</span>
          <div className="flex gap-5">
            <a href="/privacy" className="hover:text-gray-600">Privacidade</a>
            <a href="/terms" className="hover:text-gray-600">Termos de serviço</a>
            <a href="/about" className="hover:text-gray-600">Sobre nós</a>
          </div>
        </footer>
      </div>
    </>
  );
}