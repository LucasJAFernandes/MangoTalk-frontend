export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB
export const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

export interface FileValidationError {
  code: "TOO_LARGE" | "INVALID_TYPE" | "OK";
  message: string;
}

export function validateFile(file: File): FileValidationError {
  if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
    return {
      code: "INVALID_TYPE",
      message: "Tipo de ficheiro não suportado. Use JPG, PNG, WEBP ou GIF.",
    };
  }
  if (file.size > MAX_FILE_SIZE) {
    return {
      code: "TOO_LARGE",
      message: `O ficheiro excede o limite de ${Math.round(MAX_FILE_SIZE / 1024 / 1024)} MB.`,
    };
  }
  return { code: "OK", message: "" };
}

export function validateFiles(files: File[]): { valid: File[]; errors: FileValidationError[] } {
  const valid: File[] = [];
  const errors: FileValidationError[] = [];

  for (const file of files) {
    const result = validateFile(file);
    if (result.code === "OK") {
      valid.push(file);
    } else {
      errors.push(result);
    }
  }

  return { valid, errors };
}
