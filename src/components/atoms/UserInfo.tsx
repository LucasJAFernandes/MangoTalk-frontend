import { ReactNode } from "react";

interface UserInfoItemProps {
    icon: ReactNode;
    label: string;
    value: string;
}

export const UserInfoItem = ({ icon, label, value }: UserInfoItemProps) => {
    return (
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-[#f5f2ec] dark:bg-zinc-800">
            <span className="w-4 h-4 text-orange-400 flex-shrink-0">{icon}</span>
            <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-wide font-semibold text-[#9a8f80] dark:text-zinc-500">
                    {label}
                </p>
                <p className="text-sm font-medium text-[#1a1510] dark:text-white truncate">
                    {value}
                </p>
            </div>
        </div>
    );
};