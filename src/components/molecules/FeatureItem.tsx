import { ReactNode } from "react";

interface FeatureItemProps {
    icon: ReactNode;
    title: string;
    description: string;
}

export function FeatureItem({ icon, title, description }: FeatureItemProps) {
    return (
        <div className="flex items-start gap-3.5">
            <div className="flex dark:bg-zinc-800 h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-orange-100 dark:border-zinc-700 bg-orange-50 text-orange-500">
                {icon}
            </div>
            <div>
                <p className="text-sm font-semibold dark:text-white text-gray-900">{title}</p>
                <p className="text-sm text-gray-500 dark:text-zinc-200">{description}</p>
            </div>
        </div>
    );
}