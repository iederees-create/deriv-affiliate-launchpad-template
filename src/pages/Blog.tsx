import { Link } from "react-router-dom";
import { Calendar, Clock } from "lucide-react";
import { blogPosts } from "../data/blogPosts";
import { Seo } from "../components/Seo";
import { ShareBar } from "../components/ShareBar";
import { DisclosureBand } from "../components/Section";
import { affiliateConfig } from "../config/affiliateConfig";

export function Blog() {
  return (
    <>
      <Seo
        title={`Education blog | ${affiliateConfig.brandName}`}
        description="Demo-first guides on risk, synthetic indices, and Deriv platforms from an independent partner desk. Not financial advice."
        path="/blog"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "Apex Trade Network Blog",
          url: "https://iederees-create.github.io/deriv-affiliate-launchpad-template/blog"
        }}
      />
      <section className="page-hero">
        <p className="eyebrow">Trading Strategies & Guides</p>
        <h1>Read the risk notes before you read a setup.</h1>
        <p>These guides are educational. They do not promise profits, win rates, or income.</p>
        <div className="blog-share">
          <ShareBar
            url="https://iederees-create.github.io/deriv-affiliate-launchpad-template/blog"
            title="Apex Trade Network blog"
            text="Guides on synthetic indices, risk, and the public RSI Eclipse practice desk."
            label="Share the blog"
          />
        </div>
      </section>
      <section className="section blog-grid">
        {blogPosts.map((post) => (
          <article className="post-card" key={post.slug}>
            <p className="post-meta"><Calendar size={15} aria-hidden="true" /> {post.date} <Clock size={15} aria-hidden="true" /> {post.readTime}</p>
            <h2>{post.title}</h2>
            <p>{post.excerpt}</p>
            <Link className="text-link" to={`/blog/${post.slug}`}>Read article</Link>
          </article>
        ))}
      </section>
      <DisclosureBand />
    </>
  );
}
