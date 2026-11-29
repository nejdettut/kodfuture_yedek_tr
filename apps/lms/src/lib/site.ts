// Canlı adresler yalnızca ortam değişkeniyle verilir (TALIMAT §4).
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL?.trim() || null;
