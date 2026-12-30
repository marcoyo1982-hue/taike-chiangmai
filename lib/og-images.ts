const OG_SLUGS = new Set([
  "10-baht-fruit-shake",
  "about",
  "arise-business-park",
  "astra-infinite",
  "astra-wellnest-mahidol",
  "caramellow-cafe",
  "chiang-mai-best-season",
  "chiang-mai-breakfast",
  "chiang-mai-luggage-storage",
  "chiang-mai-markets-2026",
  "chiang-mai-new-year-lantern-ban",
  "chiang-mai-once-is-enough",
  "chiang-mai-property-guide",
  "chiang-mai-stay-guide",
  "chiang-mai-sunday-market",
  "chiang-mai-tram",
  "chiangmai-change",
  "chiangmai-cost-of-living-real-budget",
  "chiangmai-red-truck",
  "ha-roti",
  "hot-food-plastic-bags",
  "mooyim-jimjum-hotpot",
  "phungto-steak",
  "sapa-coffee-786",
  "sato-coffee",
  "tai-thun-baan",
  "thai-double-parking",
  "thailand-flower-offerings-guide",
  "wat-chedi-luang-broken-stupa",
  "wat-mae-kaet-noi",
]);

/** 回傳壓縮版 JPG 分享圖（/og/<slug>），沒有專屬圖時用原封面。 */
export function ogImage(slug: string, fallback: string): string {
  return OG_SLUGS.has(slug) ? `/og/${slug}` : fallback;
}
