import type { ReactNode } from "react";
import { SiteHeader } from "@/components/organisms/SiteHeader";
export default async function SiteLayout({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-dvh flex flex-col">
            <SiteHeader />
            {children}
        </div>
    );

}
