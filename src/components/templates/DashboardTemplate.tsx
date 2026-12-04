import { ActivityCard } from "@/components/organisms/ActivityCard";
import { HeroCard } from "@/components/organisms/HeroCard";
import { P2PBanner } from "@/components/organisms/P2PBanner";
import { QuickActions } from "@/components/organisms/QuickActions";
import { RoomsCard } from "@/components/organisms/RoomsCard";
import { DashboardData, User } from "@/types/dashboard.types";

interface Friend {
    id: string;
    name: string;
    avatar_url?: string;
}

interface DashboardTemplateProps {
    content: DashboardData | null;
    onlineFriends: User[];
}

function toFriend(user: User): Friend {
    return {
        id: user.id,
        name: user.name,
        avatar_url: user.avatar_url ?? undefined,
    };
}

export function DashboardTemplate({ content, onlineFriends }: DashboardTemplateProps) {
    const friends: Friend[] = onlineFriends.map(toFriend);

    return (
        <main className="h-full min-h-0 min-w-0 overflow-y-auto overscroll-contain p-3 [touch-action:pan-y] sm:p-5">
            <div className="mx-auto max-w-6xl space-y-4 sm:space-y-5">
                <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    <HeroCard />
                    <P2PBanner />
                </div>
                <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    <RoomsCard servers={content?.recent_servers || []} />
                    <ActivityCard conversations={content?.conversations || []} />
                    <QuickActions friends={friends} />
                </div>
            </div>
        </main>
    );
}
