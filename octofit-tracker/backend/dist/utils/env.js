"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCorsOrigins = exports.getApiBaseUrl = void 0;
/**
 * Get API base URL based on environment
 * - If running in GitHub Codespaces, use $CODESPACE_NAME-8000.app.github.dev
 * - Otherwise, use localhost:8000
 */
const getApiBaseUrl = () => {
    if (process.env.CODESPACE_NAME) {
        return `https://${process.env.CODESPACE_NAME}-8000.app.github.dev`;
    }
    return `http://localhost:${process.env.PORT || 8000}`;
};
exports.getApiBaseUrl = getApiBaseUrl;
/**
 * Get CORS origin configuration
 */
const getCorsOrigins = () => {
    const origins = ['http://localhost:3000', 'http://localhost:5173'];
    if (process.env.CODESPACE_NAME) {
        origins.push(`https://${process.env.CODESPACE_NAME}-3000.app.github.dev`);
        origins.push(`https://${process.env.CODESPACE_NAME}-5173.app.github.dev`);
    }
    return origins;
};
exports.getCorsOrigins = getCorsOrigins;
//# sourceMappingURL=env.js.map