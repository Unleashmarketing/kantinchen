import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { blogPosts, formatBlogDate, getBlogPost } from "@/data/blog";
import { SiteNav } from "@/components/site/SiteNav";
import { SiteFooter } from "@/components/site/SiteFooter";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getBlogPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Artikel nicht gefunden – Laras Kantinchen" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { post } = loaderData;
    const title = `${post.title} | Laras Kantinchen`;
    return {
      meta: [
        { title },
        { name: "description", content: post.excerpt },
        { property: "og:title", content: title },
        { property: "og:description", content: post.excerpt },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: `https://laras-kantinchen.de/blog/${post.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.excerpt,
            datePublished: post.date,
            author: { "@type": "Organization", name: "Laras Kantinchen" },
          }),
        },
      ],
    };
  },
  notFoundComponent: BlogNotFound,
  component: BlogArticle,
});

function BlogNotFound() {
  return (
    <>
      <SiteNav />
      <main className="blog-article">
        <h1>Artikel nicht gefunden</h1>
        <p className="blog-intro">Diesen Beitrag gibt es leider nicht (mehr).</p>
        <Link to="/blog" className="btn-cta">
          Zum Blog
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}

function BlogArticle() {
  const { post } = Route.useLoaderData();
  const more = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <SiteNav />

      <article className="blog-article">
        <Link to="/blog" className="blog-back">
          ← Alle Artikel
        </Link>
        <span className="section-label">{post.category}</span>
        <h1>{post.title}</h1>
        <div className="blog-meta">
          {formatBlogDate(post.date)} · {post.readingMinutes} Min. Lesezeit · Laras Kantinchen
        </div>

        <img className="blog-cover" src={post.img} alt={post.imgAlt} />

        <p className="blog-summary">
          <strong>Die kurze Antwort:</strong> {post.summary}
        </p>
        <p className="blog-intro">{post.intro}</p>

        {post.sections.map((s) => (
          <section className="blog-section" key={s.heading}>
            <h2>{s.heading}</h2>
            {s.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </section>
        ))}

        <div className="blog-faq">
          <h2>{post.faqTitle}</h2>
          <dl>
            {post.faq.map((f) => (
              <div key={f.q}>
                <dt>{f.q}</dt>
                <dd>{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="blog-cta">
          <div>
            <h2>Lust auf einen Foodtruck bei deinem Event?</h2>
            <p>Datum, Ort und ungefähre Gästezahl reichen für ein unverbindliches Angebot.</p>
          </div>
          <Link to="/" hash="kontakt" className="btn-cta">
            Jetzt anfragen
          </Link>
        </div>
      </article>

      {more.length > 0 && (
        <section className="blog-more">
          <div className="blog-more-inner">
            <span className="section-label">Weiterlesen</span>
            <div className="blog-more-grid">
              {more.map((p) => (
                <Link
                  to="/blog/$slug"
                  params={{ slug: p.slug }}
                  className="event-card blog-card"
                  key={p.slug}
                >
                  <img className="event-card-img" src={p.img} alt={p.imgAlt} />
                  <div className="event-card-body">
                    <span className="event-date">{p.category}</span>
                    <h3 className="event-title">{p.title}</h3>
                    <span className="event-more">
                      Weiterlesen <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <SiteFooter />
    </>
  );
}
