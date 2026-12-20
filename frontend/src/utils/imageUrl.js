export const getImageUrl = (img) => {
  if (!img) return "";
  if (img.startsWith("http") || img.startsWith("/images")) return img;
  return `${import.meta.env.VITE_API_URL.replace("/api", "")}${img}`;
};