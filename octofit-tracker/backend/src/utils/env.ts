/**
 * Get API base URL based on environment
 * - If running in GitHub Codespaces, use $CODESPACE_NAME-8000.app.github.dev
 * - Otherwise, use localhost:8000
 */
export const getApiBaseUrl = (): string => {
  if (process.env.CODESPACE_NAME) {
    return `https://${process.env.CODESPACE_NAME}-8000.app.github.dev`;
  }
  return `http://localhost:${process.env.PORT || 8000}`;
};

/**
 * Get CORS origin configuration
 */
export const getCorsOrigins = (): string[] => {
  const origins = ['http://localhost:3000', 'http://localhost:5173'];

  if (process.env.CODESPACE_NAME) {
    origins.push(`https://${process.env.CODESPACE_NAME}-3000.app.github.dev`);
    origins.push(`https://${process.env.CODESPACE_NAME}-5173.app.github.dev`);
  }

  return origins;
};
