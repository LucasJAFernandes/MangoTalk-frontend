"use server";
import { handleAction } from "@/lib/actions/utils";
import { getServers, getServer, getServerChannel, postServers, postChannel, postExitServer, getFriendsServer } from "@/lib/api/services";
import type { ActionResult } from "@/lib/actions/utils";
import type { FriendsSearchData, ServerChannelData, ServerListData, ServerRoomData } from "@/types/api.types";

export async function getServersAction(page = 1, query = ""): Promise<ActionResult<ServerListData>> {
    if (process.env.PREVIEW_MODE === "true") {
        const { previewDashboard } = await import("@/lib/preview-data");
        const normalizedQuery = query.trim().toLowerCase();
        const rooms = page === 1
            ? previewDashboard.recent_servers.filter((room) =>
                !normalizedQuery || `${room.name} ${room.description || ""}`.toLowerCase().includes(normalizedQuery)
            )
            : [];

        return { success: true, data: Object.assign(rooms, { hasNext: false }) };
    }

    return handleAction<ServerListData>(() =>
        getServers(page, query)
    );
}
export async function getServerChannelAction(serverId: string, channelId: string): Promise<ActionResult<ServerChannelData>> {
    return handleAction<ServerChannelData>(() =>
        getServerChannel(serverId, channelId)
    );
}
export async function getFriendAction(serverId: string): Promise<ActionResult<FriendsSearchData>> {
    return handleAction<FriendsSearchData>(() =>
        getFriendsServer(serverId, { page: 1, search: "" })
    );
}
export async function getServerAction(serverId: string): Promise<ActionResult<ServerRoomData>> {
    return handleAction<ServerRoomData>(() =>
        getServer(serverId)
    );
}
export async function postServersAction(data: { serverName: string; serverDesc: string; privacy: boolean; icon?: File; }) {
    return handleAction(() =>
        postServers(data)
    );
}
export async function postChannelAction(channel: { name: string; private: boolean; type: "text" | "voice" }, serverId: string) {
    return handleAction(() =>
        postChannel(channel, serverId)
    );
}
export async function postExitServerAction(serverId: string) {
    return handleAction(() =>
        postExitServer(serverId)
    );
}
