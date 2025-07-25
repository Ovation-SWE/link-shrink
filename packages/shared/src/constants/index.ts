export const SHORT_CODE_LENGTH = 6;
export const MAX_SHORT_CODE_LENGTH = 20;
export const MIN_SHORT_CODE_LENGTH = 3;
export const DEFAULT_RATE_LIMIT = 100;
export const DEFAULT_RATE_LIMIT_WINDOW = 15 * 60 * 1000; // 15 minutes

export const ERROR_MESSAGES = {
  INVALID_URL: 'Invalid URL format',
  INVALID_SHORT_CODE: 'Invalid short code format',
  SHORT_CODE_EXISTS: 'Short code already exists',
  LINK_NOT_FOUND: 'Link not found',
  LINK_EXPIRED: 'Link has expired',
  UNAUTHORIZED: 'Unauthorized access',
  FORBIDDEN: 'Access forbidden',
  INVALID_CREDENTIALS: 'Invalid email or password',
  USER_EXISTS: 'User already exists',
  RATE_LIMIT_EXCEEDED: 'Too many requests',
} as const;

export const SUCCESS_MESSAGES = {
  LINK_CREATED: 'Link created successfully',
  LINK_UPDATED: 'Link updated successfully',
  LINK_DELETED: 'Link deleted successfully',
  USER_REGISTERED: 'User registered successfully',
  LOGIN_SUCCESS: 'Logged in successfully',
} as const;
