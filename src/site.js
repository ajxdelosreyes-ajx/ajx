export const COMPANY = "AJX Information Technology Solutions";
export const EMAIL = "ajxdelosreyes@gmail.com";
export const PHONE = "+63 995 925 5328";
export const WHATSAPP = "https://wa.me/639959255328";

export const DELETE_MAIL = `mailto:${EMAIL}?subject=Delete%20my%20account&body=App%20name%3A%0AAccount%20email%3A%0ADisplay%20name%20(if%20any)%3A%0A%0AI%20want%20this%20account%20and%20the%20personal%20data%20tied%20to%20it%20deleted.`;

export const SUPPORT_MAIL = `mailto:${EMAIL}?subject=AJX%20app%20support&body=App%20name%3A%0AAccount%20email%3A%0AWhat%20happened%3A%0A`;

export function publicPath(path) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  if (path === "/") return base || "/";
  return `${base}${path}`;
}

export function routerBasename() {
  return import.meta.env.BASE_URL.replace(/\/$/, "");
}
