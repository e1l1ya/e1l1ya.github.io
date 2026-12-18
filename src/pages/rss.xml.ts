import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { siteConfig } from "../../site.config";
import { getPosts } from "../lib/posts";

export const GET: APIRoute = async (context) => {
  const posts = await getPosts();

  return rss({
    title: siteConfig.site.title,
    description: siteConfig.site.description,
    site: context.site ?? siteConfig.site.url,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.description,
      link: `/posts/${post.slug}/`,
      categories: [post.data.category, ...post.data.tags],
    })),
    customData: `<language>${siteConfig.site.locale}</language>`,
  });
};
