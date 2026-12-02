import sharp from "sharp";
import { AssistantError } from "./assistant-http";
export const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
export async function optimizeAnimalPhoto(
  file: File,
  detail = false,
): Promise<Buffer> {
  if (file.size < 1 || file.size > MAX_PHOTO_BYTES)
    throw new AssistantError(413, "PHOTO_SIZE", "Envie uma foto de até 5 MB.");
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type))
    throw new AssistantError(
      415,
      "PHOTO_TYPE",
      "Use uma foto JPEG, PNG ou WebP.",
    );
  try {
    const bytes = Buffer.from(await file.arrayBuffer());
    const image = sharp(bytes, {
      limitInputPixels: 16000000,
      animated: false,
      failOn: "warning",
    });
    const metadata = await image.metadata();
    if (
      !["jpeg", "png", "webp"].includes(metadata.format ?? "") ||
      (metadata.pages ?? 1) > 1 ||
      !metadata.width ||
      !metadata.height ||
      metadata.width < 32 ||
      metadata.height < 32
    )
      throw new Error("Formato inválido");
    const side = detail ? 1600 : 1024;
    return await image
      .rotate()
      .resize({
        width: side,
        height: side,
        fit: "inside",
        withoutEnlargement: true,
      })
      .jpeg({ quality: 75 })
      .toBuffer();
  } catch {
    throw new AssistantError(
      415,
      "PHOTO_INVALID",
      "Não foi possível abrir essa foto. Escolha uma imagem válida.",
    );
  }
}
