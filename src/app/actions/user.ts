"use server";
import { handleAction } from "@/lib/actions/utils";
import { getFriends, getFriendsPage, postFriendAccept, patchUser, postFriendRefuse, deleteFriendSent, postFriendRequest, postBlockFriend, DeleteRemoveFriend } from "@/lib/api/services";
import type { ActionResult } from "@/lib/actions/utils";
import type { FriendsPageData, FriendsSearchData, ProfileUpdateData } from "@/types/api.types";

export async function getFriendsAction(page = 1, query = ""): Promise<ActionResult<FriendsSearchData>> {
    return handleAction<FriendsSearchData>(() =>
        getFriends(page, query)
    );
}
export async function getFriendsPageAction(): Promise<ActionResult<FriendsPageData>> {
    if (process.env.PREVIEW_MODE === "true") {
        const { previewFriends } = await import("@/lib/preview-data");
        return { success: true, data: previewFriends };
    }

    return handleAction<FriendsPageData>(() =>
        getFriendsPage()
    );
}
export async function postAcceptFriendAction(friendshipId: string) {
    return handleAction(() =>
        postFriendAccept(friendshipId)
    );
}
export async function postRefuseFriendAction(friendshipId: string) {
    return handleAction(() =>
        postFriendRefuse(friendshipId)
    );
}
export async function blockFriendAction(targetId: string) {
    return handleAction(() =>
        postBlockFriend(targetId)
    );
}
export async function removeFriendAction(targetId: string) {
    return handleAction(() =>
        DeleteRemoveFriend(targetId)
    );
}
export async function FriendRequestAction(username: string) {
    return handleAction(() =>
        postFriendRequest(username)
    );
}
export async function deleteFriendSentAction(friendshipId: string) {
    return handleAction(() =>
        deleteFriendSent(friendshipId)
    );
}
export async function patchUserAction(changes: { name?: string; username?: string; avatarFile?: File }): Promise<ActionResult<ProfileUpdateData>> {
    return handleAction<ProfileUpdateData>(() =>
        patchUser(changes)
    );
}