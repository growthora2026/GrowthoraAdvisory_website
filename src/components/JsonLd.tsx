/**
 * Injects a JSON-LD structured-data block. Renders a single script tag; safe
 * to use inside both server and client component trees.
 */
export function JsonLd({ data, id }: { data: unknown; id?: string }) {
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
