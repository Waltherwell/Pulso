import { getInitials } from "../utils/avatar";

export function Avatar({ name, avatarUrl, size = "md" }) {
  const sizes = {
    sm: "h-9 w-9 text-sm",
    md: "h-12 w-12 text-base",
    lg: "h-16 w-16 text-xl",
  };

  const sizeClass = sizes[size] || sizes.md;

  if (avatarUrl) {
    return (
      <img
        src={avatarUrl}
        alt={name ? `Foto de ${name}` : "Foto de perfil"}
        className={`${sizeClass} rounded-full object-cover border border-white/10 shadow-sm`}
      />
    );
  }

  return (
    <div
      className={`${sizeClass} rounded-full bg-yellow-400 text-black font-bold flex items-center justify-center shadow-sm`}
      title={name || "Usuário Pulso"}
    >
      {getInitials(name)}
    </div>
  );
}