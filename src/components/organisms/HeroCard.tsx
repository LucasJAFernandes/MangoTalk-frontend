"use client";

import { Github, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useUser } from "@/contexts/UserContext";
import { Button } from "@/components/atoms/Button";
import { Leaf } from "@/components/atoms/Leaf";
import { DecorativeGlow } from "@/components/molecules/DecorativeGlow";
import Image from "next/image";

export function HeroCard() {
    const user = useUser();
    const vowels = ["a", "e", "o", "u"];
    const name = user?.name ?? "Utilizador";
    function getRandomVowelIndex(name: string) {
        const chars = name.toLowerCase().split("");
        const vowelIndexes = chars
            .map((char, i) => (vowels.includes(char) ? i : -1))
            .filter((i) => i !== -1);

        if (vowelIndexes.length === 0) return -1;
        return vowelIndexes[0];
    }
    const vowelIndex = getRandomVowelIndex(name);
    const router = useRouter();

    return (
        <div className="col-span-1 min-w-0 overflow-hidden rounded-2xl border p-5 relative dark:bg-[#1a1400] dark:border-[#2a2200] bg-[#fffbf0] border-amber-100 sm:col-span-2 sm:p-8 lg:col-span-2">
            <div className="relative z-10">
                <p className="text-sm font-medium mb-1 text-gray-500">Bem-vindo de volta,</p>

                <h1
                    className="mb-3 break-words text-3xl font-black tracking-tight text-orange-500 sm:text-4xl"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                    {name.split("").map((char, index) => (
                        <span key={index} className="relative inline-block align-baseline">
                            {char}
                            {index === vowelIndex && <Leaf char={char} />}
                        </span>
                    ))}
                </h1>

                <p className="mb-6 max-w-xs text-sm leading-relaxed text-gray-500">
                    Conecta-te com as pessoas que importam,
                    <br className="hidden sm:block" />
                    de forma privada e sem limites.
                </p>

                <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:gap-3">
                    <Button className="w-full sm:w-auto" variant="outline" leftIcon={<Plus size={16} />} onClick={() => router.push("/dashboard/rooms/create")}>
                        Criar nova sala
                    </Button>
                    <Button className="w-full sm:w-auto" variant="outline" leftIcon={<Github size={16} />} onClick={() => router.push("https://github.com/LucasJAFernandes/MangoTalk")}>
                        Ver código fonte
                    </Button>
                </div>
            </div>

            <div className="pointer-events-none absolute -right-8 top-1/2 hidden -translate-y-1/2 opacity-90 sm:block lg:right-8">
                <DecorativeGlow />
                <Image src="/logo_notext.png" alt="MangoTalk Logo" width={232} height={232} className="relative z-10 h-40 w-40 object-contain lg:h-58 lg:w-58" />
            </div>
        </div>
    );
}