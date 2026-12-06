/**
 * List of blog slugs and paths where lead forms, popup forms,
 * and WhatsApp widgets must be completely disabled.
 *
 * Specific for consumer/welfare informative articles (e.g. ration cards)
 * to avoid consumer spam leads, irrelevant WhatsApp messages, and popups.
 */

export const RESTRICTED_BLOG_SLUGS = [
  "tnpds-ration-card",
  "tnpds-status-check",
  "epds-telangana",
  "tnpds-status",
] as const;

/**
 * Checks whether a given pathname belongs to one of the restricted blog pages.
 */
export function isRestrictedBlogPath(pathname?: string | null): boolean {
  if (!pathname) return false;

  const normalized = pathname.toLowerCase().trim();

  return RESTRICTED_BLOG_SLUGS.some((slug) => {
    return (
      normalized === `/blog/${slug}` ||
      normalized.startsWith(`/blog/${slug}/`) ||
      normalized === `/growthora-insights/${slug}` ||
      normalized.startsWith(`/growthora-insights/${slug}/`) ||
      normalized.includes(slug)
    );
  });
}

/**
 * Checks whether a specific slug matches a restricted blog slug.
 */
export function isRestrictedSlug(slug?: string | null): boolean {
  if (!slug) return false;
  const normalized = slug.toLowerCase().trim();
  return RESTRICTED_BLOG_SLUGS.some(
    (s) => normalized === s || normalized.includes(s)
  );
}
