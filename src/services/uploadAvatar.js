export async function uploadAvatar(supabase, userId, file) {
  if (!file) {
    return null;
  }

  const allowedTypes = ["image/png", "image/jpeg", "image/webp"];

  if (!allowedTypes.includes(file.type)) {
    throw new Error("Envie uma imagem PNG, JPG ou WEBP.");
  }

  const maxSize = 2 * 1024 * 1024;

  if (file.size > maxSize) {
    throw new Error("A imagem precisa ter no máximo 2MB.");
  }

  const extension = file.name.split(".").pop()?.toLowerCase() || "png";

  const filePath = `${userId}/avatar.${extension}`;

  const { error: uploadError } = await supabase.storage
    .from("avatars")
    .upload(filePath, file, {
      cacheControl: "3600",
      upsert: true,
    });

  if (uploadError) {
    throw uploadError;
  }

  const { data } = supabase.storage.from("avatars").getPublicUrl(filePath);

  return `${data.publicUrl}?v=${Date.now()}`;
}