/**
 * Get API base URL based on environment
 * - If running in GitHub Codespaces, use $CODESPACE_NAME-8000.app.github.dev
 * - Otherwise, use localhost:8000
 */
export declare const getApiBaseUrl: () => string;
/**
 * Get CORS origin configuration
 */
export declare const getCorsOrigins: () => string[];
//# sourceMappingURL=env.d.ts.map