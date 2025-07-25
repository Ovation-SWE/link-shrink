import validator from 'validator';

export const isValidUrl = (url: string): boolean => {
  return validator.isURL(url, {
    protocols: ['http', 'https'],
    require_protocol: true,
  });
};

export const sanitizeUrl = (url: string): string => {
  return url.trim();
};

export const isValidShortCode = (shortCode: string): boolean => {
  // Only allow alphanumeric characters and dashes
  return /^[a-zA-Z0-9-_]+$/.test(shortCode);
};

export const isValidEmail = (email: string): boolean => {
  return validator.isEmail(email);
};
