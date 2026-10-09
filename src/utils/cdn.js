export const getCdnUrl = (path) => {
  const cdnBase = import.meta.env.VITE_CDN_URL || '';
  if (!cdnBase || !path) return path;
  if (path.startsWith('http')) return path;
  
  const cleanBase = cdnBase.replace(/\/$/, '');
  const cleanPath = path.replace(/^\//, '');
  
  return `${cleanBase}/${cleanPath}`;
};
