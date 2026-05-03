export function getInitials(name = "") {
  const cleanName = name.trim();

  if (!cleanName) {
    return "P";
  }

  const parts = cleanName.split(/\s+/);

  if (parts.length === 1) {
    return parts[0].charAt(0).toUpperCase();
  }

  const first = parts[0].charAt(0);
  const last = parts[parts.length - 1].charAt(0);

  return `${first}${last}`.toUpperCase();
}