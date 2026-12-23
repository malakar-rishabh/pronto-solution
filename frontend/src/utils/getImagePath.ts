export function getImagePath(path: string): string {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

  if (!path.startsWith("/") || path.startsWith("//")) {
    return path;
  }

  if (basePath && path.startsWith(`${basePath}/`)) {
    return path;
  }

  return `${basePath}${path}`;
}