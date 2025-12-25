export const COOKIE_NAME = "app_session_id";
export const ONE_YEAR_MS = 1000 * 60 * 60 * 24 * 365;
export const AXIOS_TIMEOUT_MS = 30_000;
export const UNAUTHED_ERR_MSG = 'Please login (10001)';
export const NOT_ADMIN_ERR_MSG = 'You do not have required permission (10002)';

export const APP_TITLE = "Project Management App";
export const APP_LOGO = "https://placehold.co/128x128/E1E7EF/1F2937?text=PM";

// Simplified login URL since backend auth is removed
export const getLoginUrl = () => {
  return "/";
};
