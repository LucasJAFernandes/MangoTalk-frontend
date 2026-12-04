"use server";
import { handleAction } from "@/lib/actions/utils";
import { postImages } from "@/lib/api/services";
import type { ActionResult } from "@/lib/actions/utils";
import type { ImageUploadData } from "@/types/api.types";

export async function postImagesAction(image: File[]): Promise<ActionResult<ImageUploadData>> {
    return handleAction<ImageUploadData>(() =>
        postImages(image)
    );
}