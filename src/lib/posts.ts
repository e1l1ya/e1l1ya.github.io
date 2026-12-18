import { getCollection, type CollectionEntry } from "astro:content";
import { slugify } from "./utils";

export type PostEntry = CollectionEntry<"blog">;

export interface Post extends PostEntry {
  slug: string;
  wordCount: number;
  readingTime: number;
  tagSlugs: string[];
  plainText: string;
  searchText: string;
}

export interface Tag {
  name: string;
  slug: string;
  count: number;
  posts: Post[];
}

export function stripMarkdown(markdown: string): string {
  return markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/[*_~>#-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function countWords(markdown: string): number {
  return stripMarkdown(markdown).split(/\s+/).filter(Boolean).length;
}

export async function getPosts(
  options: { includeDrafts?: boolean } = {},
): Promise<Post[]> {
  const includeDrafts = options.includeDrafts ?? import.meta.env.DEV;
  const entries = await getCollection(
    "blog",
    ({ data }) => includeDrafts || !data.draft,
  );

  const posts = entries.map((entry) => {
    const body = entry.body ?? "";
    const plainText = stripMarkdown(body);
    const wordCount = countWords(body);

    return {
      ...entry,
      slug: entry.id,
      wordCount,
      readingTime: Math.max(1, Math.ceil(wordCount / 200)),
      tagSlugs: entry.data.tags.map(slugify),
      plainText,
      searchText: [
        entry.data.title,
        entry.data.summary,
        entry.data.tags.join(" "),
        plainText,
      ]
        .join(" ")
        .toLowerCase(),
    };
  });

  return posts.sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );
}

export function getAllTags(posts: Post[]): Tag[] {
  const tags = new Map<string, Tag>();

  for (const post of posts) {
    post.data.tags.forEach((tag, index) => {
      const slug = post.tagSlugs[index] ?? slugify(tag);
      let entry = tags.get(slug);
      if (!entry) {
        entry = { name: tag, slug, count: 0, posts: [] };
        tags.set(slug, entry);
      }
      entry.posts.push(post);
      entry.count += 1;
    });
  }

  return [...tags.values()].sort(
    (a, b) => b.count - a.count || a.name.localeCompare(b.name),
  );
}

export function getTotalWords(posts: Post[]): number {
  return posts.reduce((total, post) => total + post.wordCount, 0);
}
