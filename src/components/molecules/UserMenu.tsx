"use client";
import { ChevronDown, LogOut } from "lucide-react";
import { useState } from "react";
import UserImage from "../atoms/UserImage";

interface UserMenuProps {
    name: string;
    username?: string;
    avatarUrl?: string;
    onLogout: () => void;
}

export const UserMenu = ({
    name,
    username,
    avatarUrl,
    onLogout
}: UserMenuProps) => {
    const [isOpen, setIsOpen] = useState(false);

    const handleLogout = () => {
        setIsOpen(false);
        onLogout();
    };

    return (
        <div className="relative inline-block">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl transition-colors hover:bg-orange-50 dark:bg-[#262626] bg-gray-100"
                aria-expanded={isOpen}
                aria-haspopup="true"
            >
                <div className="relative w-6 h-6 rounded-full overflow-hidden bg-zinc-400 flex items-center justify-center">
                    <UserImage url={avatarUrl} name={name} className={""} />
                </div>
                <ChevronDown className={`${isOpen ? 'rotate-180' : ''} transition-transform`} />
            </button>

            {isOpen && (
                <>
                    <div
                        className="fixed inset-0 z-40"
                        onClick={() => setIsOpen(false)}
                    />

                    <div className="absolute right-0 mt-2 w-52 rounded-xl border dark:border-zinc-700 border-gray-200 bg-white dark:bg-[#1f1f1f] shadow-xl overflow-hidden z-50">
                        <div className="px-4 py-3 border-b dark:border-zinc-700">
                            <p className="font-medium">{name}</p>
                            {username && (
                                <p className="text-sm text-gray-500">@{username}</p>
                            )}
                        </div>

                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                        >
                            <LogOut size={18} />
                            Terminar sessão
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};