// 📁 src/components/organisms/PageHeader/index.tsx
"use client";

import { useUser } from "@/contexts/UserContext";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { SearchInput } from "@/components/atoms/SearchInput";
import { NotificationBell } from "@/components/atoms/NotificationBell";
import { UserMenu } from "@/components/molecules/UserMenu";
import { useNotifications } from "@/hooks/useNotifications";
import { useGlobalNotifications } from "@/hooks/useGlobalNotifications";
import { useLogout } from "@/hooks/useLogout";
import { Menu } from "lucide-react";

export const PageHeader = ({ onMenuClick }: { onMenuClick?: () => void }) => {
    const user = useUser();
    const router = useRouter();
    const [search, setSearch] = useState("");

    const { unreadCount } = useNotifications({
        autoLoad: true,
        interval: 30000,
    });
    useGlobalNotifications({
        ignoreOwnMessages: true,
        onlyWhenHidden: true,
        autoCloseDelay: 5000,
        soundUrl: "/notification-sound.mp3",
    });

    const { logout } = useLogout();

    const handleNotificationClick = () => {
        router.push("/dashboard/notifications");
    };

    const handleSearch = (value: string) => {
        setSearch(value);
    };

    const name = user?.name ?? "Utilizador";

    return (
        <header className="flex items-center gap-3 justify-between px-4 sm:px-6 py-3.5 border-b flex-shrink-0 dark:bg-[#161616] dark:border-[#2a2a2a] border-gray-100 bg-white">
            <button aria-label="Abrir menu" onClick={onMenuClick} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gray-200 text-gray-600 lg:hidden dark:border-zinc-700 dark:text-gray-300">
                <Menu className="h-5 w-5" />
            </button>
            <div className="relative min-w-0 w-72 max-w-full">
                <SearchInput
                    value={search}
                    onChange={handleSearch}
                    placeholder="Pesquise Servidor"
                />
            </div>

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                <NotificationBell
                    count={unreadCount}
                    onClick={handleNotificationClick}
                />

                <UserMenu
                    name={name}
                    username={user?.username}
                    avatarUrl={user?.avatar_url ?? undefined}
                    onLogout={logout}
                />
            </div>
        </header>
    );
};

export default PageHeader;