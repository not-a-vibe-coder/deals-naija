import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { INFO_PAGES } from "@/data/site";
import { Container, PageHeader, SiteShell } from "@/components/layout/SiteShell";

export const Route = createFileRoute("/info/$slug")({
  loader: ({ params }) => {
    const page = INFO_PAGES[params.slug];
    if (!page) throw notFound();
    return { page };
  },
  component: InfoPage,
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.page.title} — NaijaDeals` },
          { name: "description", content: loaderData.page.intro },
        ]
      : [],
  }),
});

function InfoPage() {
  const { page } = Route.useLoaderData();

  return (
    <SiteShell>
      <PageHeader eyebrow="NaijaDeals" title={page.title} description={page.intro} />

      <Container className="py-10 sm:py-12">
        <div className="max-w-2xl space-y-10">
          {page.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-xl tracking-[-0.02em] text-ink">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3">
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="text-pretty leading-relaxed text-ink-soft">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}

          <div className="rounded-2xl border border-border bg-cream p-5">
            <p className="text-sm font-semibold text-ink">Still need a hand?</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Support answers order questions the same day, Monday to Saturday.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                to="/info/$slug"
                params={{ slug: "contact" }}
                className="inline-flex h-10 items-center rounded-sm bg-forest px-5 text-sm font-bold text-cream transition hover:bg-forest-deep"
              >
                Contact us
              </Link>
              <Link
                to="/track-order"
                className="inline-flex h-10 items-center rounded-sm border border-border px-5 text-sm font-bold text-ink transition hover:border-forest hover:text-forest"
              >
                Track an order
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </SiteShell>
  );
}
