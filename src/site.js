export const COMPANY = "AJX Information Technology Solutions";
export const EMAIL = "ajxdelosreyes@gmail.com";
export const PHONE = "+63 995 925 5328";
export const WHATSAPP = "https://wa.me/639959255328";
export const PRODUCT_HOME = "https://rewards-hub.shop/";
export const ACCOUNT_DELETION = "https://rewards-hub.shop/legal/account-deletion";

export const SUPPORT_MAIL = `mailto:${EMAIL}?subject=AJX%20app%20support&body=App%20name%3A%0AAccount%20email%3A%0AWhat%20happened%3A%0A`;

export function publicPath(path) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  if (path === "/") return base || "/";
  return `${base}${path}`;
}

export function routerBasename() {
  return import.meta.env.BASE_URL.replace(/\/$/, "");
}
