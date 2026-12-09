import { getOrganizationJsonLd } from "@/lib/organizationSchema";

/** The one Organization + WebSite graph, rendered once on every page (via PublicShell). */
export default function OrganizationJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(getOrganizationJsonLd()) }}
    />
  );
}
