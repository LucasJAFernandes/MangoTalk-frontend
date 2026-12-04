"use server";
import { handleAction } from "@/lib/actions/utils";
import { getConversations, getConversationValidation, getConversationMessage, postCreateGroup, postacceptServerInvite } from "@/lib/api/services";
import type { ActionResult } from "@/lib/actions/utils";
import type { ConversationMessagesData, ConversationValidationData, ConversationsData } from "@/types/api.types";

export async function getConversationsAction(date: string): Promise<ActionResult<ConversationsData>> {
    if (process.env.PREVIEW_MODE === "true") {
        const { previewConversations } = await import("@/lib/preview-data");
        return { success: true, data: { conversations: previewConversations } };
    }

    return handleAction<ConversationsData>(() =>
        getConversations(date)
    );
}
export async function getConversationsMessagesAction(conversationId: string, before?: string): Promise<ActionResult<ConversationMessagesData>> {
    if (process.env.PREVIEW_MODE === "true") {
        const { previewConversation } = await import("@/lib/preview-data");
        return { success: true, data: previewConversation };
    }

    return handleAction<ConversationMessagesData>(() =>
        getConversationMessage(conversationId, before)
    );
}
export async function getConversationValidationAction(userId: string): Promise<ActionResult<ConversationValidationData>> {
    return handleAction<ConversationValidationData>(() =>
        getConversationValidation(userId)
    );
}
export async function postCreateGroupAction(name: string, userIds: string[], image?: File): Promise<ActionResult<ConversationValidationData>> {
    return handleAction<ConversationValidationData>(() =>
        postCreateGroup(name, userIds, image)
    );
}
export async function postacceptServerInviteAction(serverId: string) {
    return handleAction(() =>
        postacceptServerInvite(serverId)
    );
}