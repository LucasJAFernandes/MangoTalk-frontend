import { usePathname } from "next/navigation";
import { NAV_ITEMS, NavId } from "@/lib/constants/navigation";

export const useActiveNav = (): NavId => {
    const pathname = usePathname();

    const match = NAV_ITEMS
        .filter((item) => pathname === item.route || pathname.startsWith(`${item.route}/`))
        .sort((a, b) => b.route.length - a.route.length)[0];

    return match?.id || "início";
};