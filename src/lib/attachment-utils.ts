type MessageAttachment = {
  filename: string;
  is_image?: boolean;
};

function isImageFileName(filename: string): boolean {
  return /\.(avif|gif|jpe?g|png|svg|webp)$/i.test(filename);
}

const PREVIEWABLE_EXTENSIONS = [
  ".pdf",
  ".jpg",
  ".jpeg",
  ".png",
  ".gif",
  ".webp",
  ".svg",
  ".txt",
  ".json",
  ".xml",
  ".html",
  ".mp4",
  ".webm",
  ".mp3",
  ".wav",
] as const;

export function isAttachmentImage(attachment: MessageAttachment): boolean {
  if (attachment.is_image !== undefined) {
    return attachment.is_image;
  }
  return isImageFileName(attachment.filename);
}

export function getLocalDownloadUrl(
  attachmentId: number,
  mode: "download" | "preview" = "download"
): string {
  return `/api/webchat/attachment/${attachmentId}/download?mode=${mode}`;
}

export function canPreviewInline(filename: string): boolean {
  const ext = "." + filename.split(".").pop()?.toLowerCase();
  return PREVIEWABLE_EXTENSIONS.includes(ext as typeof PREVIEWABLE_EXTENSIONS[number]);
}

export async function downloadAttachment(
  attachmentId: number,
  filename: string
): Promise<void> {
  try {
    const url = getLocalDownloadUrl(attachmentId, "download");

    const response = await fetch(url, {
      method: "GET",
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`Download failed: ${response.status} - ${errorText}`);
      alert(
        `Download failed: ${response.status === 403 ? "No permission for this file" : "Download error"
        }`
      );
      return;
    }

    const blob = await response.blob();
    const blobUrl = window.URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = blobUrl;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    window.URL.revokeObjectURL(blobUrl);
    document.body.removeChild(anchor);
  } catch (error) {
    console.error("Download error:", error);
    alert("Error downloading file");
  }
}
