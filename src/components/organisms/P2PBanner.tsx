"use client";

import { ArrowRight, Shield } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/atoms/Button";
export function P2PBanner() {
    const router = useRouter();

    return (
        <div
            className="relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl p-5 sm:p-6 md:col-span-2 lg:col-span-1"
            style={{ background: "linear-gradient(135deg, #FF8C00 0%, #E8421A 100%)" }}
        >
            <div>
                <div className={"w-10 h-10 rounded-xl bg-white/20 flex items-center justify-centermb-4"}>
                    <Shield />
                </div>
                <h2 className="text-xl font-bold text-white leading-snug mb-2">
                    Comunicação<br />
                    transparente e privada.
                </h2>
                <p className="text-sm text-white/80 leading-relaxed">
                    Mangotalk é 100% open-source<br />
                    Comunique algum problema<br />
                    Estamos dispostos a resolver
                </p>
            </div>

            <Button
                variant="primary"
                className="mt-4 w-full z-6 justify-between bg-white text-orange-600 hover:bg-orange-50"
                rightIcon={<ArrowRight size={16} />}
                onClick={() => router.push("https://github.com/LucasJAFernandes/MangoTalk/issues")}
            >
                Relatar problema
            </Button>
        </div>
    );
}