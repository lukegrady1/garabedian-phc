import { faqs } from "@/lib/faq-content";
import { absoluteUrl } from "@/lib/schema";
import { serviceList } from "@/lib/services-content";
import { siteConfig as s } from "@/lib/site-config";

// /llms.txt (llmstxt.org): a plain-markdown summary of the business for AI
// assistants and AI search, built from the same config and content as the
// pages, sitemap and schema. Written to out/llms.txt at build time.
export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${s.businessName}`,
    "",
    `> Family-run plumbing, heating and air conditioning contractor in ${s.address.city}, MA, serving homes and businesses across ${s.serviceArea} since ${s.founded}. 24/7 emergency service.`,
    "",
    `${s.founderStory} in ${s.founded}. ${s.tagline}`,
    "",
    "## Business details",
    "",
    `- Name: ${s.businessName}`,
    `- Address: ${s.address.full}`,
    `- Phone: ${s.phone}`,
    `- Emergency: ${s.emergencyPhone} (${s.hours.emergency})`,
    `- Email: ${s.email}`,
    `- Hours: ${s.hours.weekday}; ${s.hours.saturday}; ${s.hours.sunday}`,
    `- Licensing: ${s.license}; ${s.epa}; ${s.insurance}`,
    `- Service area: ${s.serviceAreaExtended}, MA`,
    `- Facebook: ${s.facebook}`,
    `- Yelp: ${s.yelp}`,
    `- BBB: ${s.bbb}`,
    "",
    "## Services",
    "",
    ...serviceList.flatMap((svc) => [
      `### [${svc.name}](${absoluteUrl(`/services/${svc.slug}`)})`,
      "",
      svc.metaDescription,
      "",
      ...svc.offerings.map((o) => `- ${o.title}: ${o.description}`),
      "",
    ]),
    `- [Commercial plumbing, heating and AC](${absoluteUrl("/services/commercial")})`,
    `- [24/7 emergency service](${absoluteUrl("/emergency")})`,
    "",
    "## Frequently asked questions",
    "",
    ...faqs.flatMap((f) => [`### ${f.question}`, "", f.answer, ""]),
    "## Pages",
    "",
    `- [Home](${absoluteUrl("/")})`,
    `- [Services](${absoluteUrl("/services")})`,
    `- [About](${absoluteUrl("/about")})`,
    `- [Gallery](${absoluteUrl("/gallery")})`,
    `- [Reviews](${absoluteUrl("/reviews")})`,
    `- [Contact](${absoluteUrl("/contact")})`,
    `- [Emergency service](${absoluteUrl("/emergency")})`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
