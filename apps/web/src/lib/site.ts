// Canlı adresler yalnızca ortam değişkeniyle verilir. Alan adı sahipliği ve DNS doğrulanmadan
// (TALIMAT §4) kodda sabit canlı bağlantı kullanılmaz.
export const LMS_URL = process.env.NEXT_PUBLIC_LMS_URL?.trim() || null;
