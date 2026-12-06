// Files in /public are served from the site root (or the configured base path).
export const asset = (name) => `${import.meta.env.BASE_URL}${name}`;
