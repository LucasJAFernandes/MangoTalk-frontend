import { Bell } from "lucide-react";

interface NotificationBellProps {
    count: number;
    onClick?: () => void;
    className?: string;
}

export const NotificationBell = ({ count, onClick, className = "" }: NotificationBellProps) => {
    return (
        <div className="relative">
            <button
                onClick={onClick}
                className={`
                    dark:bg-[#262626] dark:text-gray-300 
                    bg-gray-100 text-gray-600 
                    w-9 h-9 rounded-xl 
                    flex items-center justify-center 
                    transition-colors hover:bg-orange-50 hover:text-orange-500
                    ${className}
                `}
                aria-label={`${count} notificações`}
            >
                <Bell />
            </button>
            {count > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-orange-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {count > 99 ? '99+' : count}
                </span>
            )}
        </div>
    );
};