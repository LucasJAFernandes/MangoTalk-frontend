import { Users, SettingsIcon, HomeIcon, MessageCircle, Headset } from "lucide-react";

export const NAV_ITEMS = [
    { id: "início", label: "Início", icon: HomeIcon, route: "/dashboard" },
    { id: "salas", label: "Salas", icon: Headset, route: "/dashboard/rooms" },
    { id: "mensagens", label: "Mensagens", icon: MessageCircle, route: "/dashboard/messages" },
    { id: "amigos", label: "Amigos", icon: Users, route: "/dashboard/friends" },
    { id: "definições", label: "Definições", icon: SettingsIcon, route: "/dashboard/settings" },
] as const;

export type NavId = typeof NAV_ITEMS[number]['id'];