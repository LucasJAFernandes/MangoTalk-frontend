"use client";
import { useRouter } from "next/navigation";
import { useUser } from "@/contexts/UserContext";
import { NAV_ITEMS, NavId } from "@/lib/constants/navigation";
import { useActiveNav } from "@/hooks/useActiveNav";
import LogoImage from "../atoms/LogoImage";
import { NavItem } from "../molecules/NavItem";
import { ThemeToggle } from "../molecules/ThemeToggle";
import { UserSideProfile } from "../molecules/UserSideProfile";

interface SidebarProps {
    openModal: () => void;
    open?: boolean;
    onClose?: () => void;
    activeItem?: NavId;
    onNavChange?: (id: NavId) => void;
}

export default function Sidebar({ openModal, open = false, onClose, activeItem: controlled, onNavChange }: SidebarProps) {
    const router = useRouter();
    const pathname = useActiveNav();
    const user = useUser();
    const activeNav = controlled ?? pathname;

    const handleNavClick = (itemId: NavId, route: string) => {
        router.push(route);
        onClose?.();
        onNavChange?.(itemId);
    };

    return (
        <>
            {open && <button aria-label="Fechar menu" className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={onClose} />}
            <aside className={`fixed inset-y-0 left-0 z-40 w-56 flex-shrink-0 flex flex-col py-5 px-3 border-r bg-white dark:bg-[#161616] dark:border-[#2a2a2a] border-gray-100 transition-transform duration-200 lg:static lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
                <div className="relative mb-5 h-12 w-full sm:h-14 lg:h-16">
                    <LogoImage text={true} />
                </div>

                <nav className="flex-1 space-y-0.5">
                    {NAV_ITEMS.map((item) => (
                        <NavItem
                            key={item.id}
                            label={item.label}
                            icon={<item.icon />}
                            active={activeNav === item.id}
                            onClick={() => handleNavClick(item.id, item.route)}
                        />
                    ))}
                </nav>

                <ThemeToggle compressed={false} />
                <UserSideProfile
                    name={user?.name}
                    avatar_url={user?.avatar_url ?? undefined}
                    onActionClick={openModal}
                />
            </aside>
        </>
    );
}