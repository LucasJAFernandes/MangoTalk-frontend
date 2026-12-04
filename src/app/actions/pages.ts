"use server";
import { handleAction } from "@/lib/actions/utils";
import { getDashboard, getNotifications } from "@/lib/api/services";
import type { ActionResult } from "@/lib/actions/utils";
import type { DashboardResponseData, NotificationsData } from "@/types/api.types";

export async function getDashboardAction(): Promise<ActionResult<DashboardResponseData>> {
    if (process.env.PREVIEW_MODE === "true") {
        const { previewDashboard } = await import("@/lib/preview-data");
        return { success: true, data: previewDashboard };
    }

    return handleAction<DashboardResponseData>(() => getDashboard());
}

export async function getNotificationsAction(): Promise<ActionResult<NotificationsData>> {
    return handleAction<NotificationsData>(() => getNotifications());
}