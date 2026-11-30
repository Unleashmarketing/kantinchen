import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { blogPosts, formatBlogDate } from "@/data/blog";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { SiteNav } from "@/components/site/SiteNav";
import { SiteFooter } from "@/components/site/SiteFooter";

const TITLE = "Blog – Tipps rund ums Foodtruck Catering | Laras Kantinchen";
const DESCRIPTION =
  "Ideen und Tipps für Firmenfeiern, Hochzeiten und Events mit Foodtruck in Mannheim, Heidelberg und der Rhein-Neckar-Region.";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://laras-kantinchen.de/blog" }],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  useScrollReveal();

  return (
    <>
      <SiteNav />

      <header className="blog-head">
        <span className="section-label">Blog</span>
        <h1 className="section-title">Ideen &amp; Tipps für dein Event.</h1>
        <p className="section-sub">
          Aus dem Alltag mit unseren Oldtimer-Foodtrucks: Inspiration für Firmenfeiern, Hochzeiten
          und alles, was gefeiert werden will.
        </p>
      </header>

      <section className="blog-list-section">
        <div className="events-list stagger-wrap">
          {blogPosts.map((post) => (
            <Link
              to="/blog/$slug"
              params={{ slug: post.slug }}
              className="event-card blog-card anim fade-up"
              key={post.slug}
            >
              <img className="event-card-img" src={post.img} alt={post.imgAlt} />
              <div className="event-card-body">
                <span className="event-date">
                  {post.category} · {formatBlogDate(post.date)}
                </span>
                <h2 className="event-title">{post.title}</h2>
                <p className="event-desc">{post.excerpt}</p>
                <span className="event-more">
                  Weiterlesen <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
