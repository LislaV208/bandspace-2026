export const formatFileNameToTitle = (fileName: string): string => {
  const fileNameWithoutExt = fileName.split(".").slice(0, -1).join(".");
  // Zamień podkreślenia i myślniki na spacje, usuń wielokrotne spacje
  return fileNameWithoutExt.replace(/[_-]/g, " ").replace(/\s+/g, " ").trim();
};
